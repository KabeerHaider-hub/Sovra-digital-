import Link from "next/link";
export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 text-center">
      <div>
        <p className="eyebrow">[ 404 ]</p>
        <h1 className="mt-4 font-display text-5xl">This floor isn’t built yet.</h1>
        <Link href="/" className="btn-primary mt-8">Back to THRONZ HQ</Link>
      </div>
    </section>
  );
}
