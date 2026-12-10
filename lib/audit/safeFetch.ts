import dns from "node:dns";
import net from "node:net";
import { Agent, fetch } from "undici";

/**
 * SSRF-safe fetching for the public audit tool.
 * - only http/https on ports 80/443
 * - every DNS answer is checked at connect time (blocks private, loopback,
 *   link-local, metadata and other reserved ranges, including DNS rebinding)
 * - redirects are followed manually and re-validated
 * - response size and time are capped
 */
const blocked = new net.BlockList();
for (const [a, p] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24],
  ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked.addSubnet(a, p, "ipv4");
for (const [a, p] of [["::", 128], ["::1", 128], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8], ["64:ff9b::", 96], ["2001:db8::", 32], ["100::", 64]] as const)
  blocked.addSubnet(a, p, "ipv6");

export function isBlockedIp(ip: string): boolean {
  const fam = net.isIP(ip);
  if (!fam) return true;
  if (fam === 6) {
    const mapped = ip.toLowerCase().match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return blocked.check(mapped[1], "ipv4");
    return blocked.check(ip, "ipv6");
  }
  return blocked.check(ip, "ipv4");
}

type LookupCb = (err: NodeJS.ErrnoException | null, address: string | dns.LookupAddress[], family?: number) => void;

const agent = new Agent({
  connect: {
    timeout: 6000,
    lookup(hostname: string, options: dns.LookupOptions, cb: LookupCb) {
      dns.lookup(hostname, { all: true }, (err, addrs) => {
        if (err) return cb(err, "");
        const ok = addrs.filter((a) => !isBlockedIp(a.address));
        if (!ok.length || ok.length !== addrs.length) {
          const e = new Error("Blocked address") as NodeJS.ErrnoException;
          e.code = "EBLOCKED";
          return cb(e, "");
        }
        if (options && options.all) return cb(null, ok);
        cb(null, ok[0].address, ok[0].family);
      });
    },
  },
});

export class AuditInputError extends Error {}

export function normalizeUrl(input: string): URL {
  let s = (input || "").trim();
  if (!s || s.length > 2048) throw new AuditInputError("Please enter a website address.");
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  let u: URL;
  try {
    u = new URL(s);
  } catch {
    throw new AuditInputError("That doesn’t look like a valid website address.");
  }
  assertAllowed(u);
  u.hash = "";
  return u;
}

function assertAllowed(u: URL) {
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new AuditInputError("Only http and https websites can be audited.");
  if (u.username || u.password) throw new AuditInputError("URLs with credentials are not allowed.");
  if (u.port && u.port !== "80" && u.port !== "443") throw new AuditInputError("Only standard web ports are allowed.");
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(host)) {
    if (isBlockedIp(host)) throw new AuditInputError("That address can’t be audited.");
  } else if (!host.includes(".") || /\.(local|localhost|internal|lan|home|corp)$/i.test(host) || host === "localhost") {
    throw new AuditInputError("Please enter a public website address.");
  }
}

export type FetchResult = { url: string; status: number; headers: Record<string, string>; body: string; ms: number; bytes: number; redirects: number };

export async function safeFetch(start: URL, opts: { maxBytes?: number; timeoutMs?: number; accept?: string } = {}): Promise<FetchResult> {
  const maxBytes = opts.maxBytes ?? 2_000_000;
  let url = start;
  const t0 = performance.now();
  for (let hop = 0; hop <= 4; hop++) {
    assertAllowed(url);
    const res = await fetch(url, {
      dispatcher: agent,
      redirect: "manual",
      signal: AbortSignal.timeout(opts.timeoutMs ?? 10000),
      headers: { "user-agent": "Mozilla/5.0 (compatible; THRONZ-Audit/1.0; +website-audit)", accept: opts.accept ?? "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5" },
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      url = new URL(res.headers.get("location")!, url);
      await res.body?.cancel();
      continue;
    }
    const ms = Math.round(performance.now() - t0);
    const reader = res.body?.getReader();
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    if (reader) {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > maxBytes) { await reader.cancel(); break; }
        chunks.push(value);
      }
    }
    const body = new TextDecoder("utf-8", { fatal: false }).decode(Buffer.concat(chunks));
    const headers: Record<string, string> = {};
    res.headers.forEach((v, k) => (headers[k] = v));
    return { url: url.toString(), status: res.status, headers, body, ms, bytes, redirects: hop };
  }
  throw new AuditInputError("The site redirected too many times.");
}
