import type { Metadata } from "next";
import { Suspense } from "react";
import AuditTool from "./AuditTool";

export const metadata: Metadata = {
  title: "Free AI Website & Growth Audit",
  description: "THRONZ AI Audit: enter your website and get a score out of 100 across 10 categories, from speed and SEO to chat, booking and AI-search readiness, plus three free fixes.",
  alternates: { canonical: "/audit" },
};

export default function AuditPage() {
  return (
    <Suspense>
      <AuditTool />
    </Suspense>
  );
}
