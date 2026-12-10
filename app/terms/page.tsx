import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      sections={[
        { h: "Use of this website", p: ["By using this website you agree to these terms. Content is provided for general information and may change without notice."] },
        { h: "Prices", p: ["Prices shown are starting ranges in USD and are not offers. Final scope and pricing are set out in a written proposal and service agreement."] },
        { h: "Free AI audit", p: ["The audit is an automated, best-effort review of publicly available information on the URL you submit. It is not a guarantee of performance, rankings or results. Only submit websites you own or are authorised to review."] },
        { h: "AI assistant", p: ["The ThronZ AI Assistant may make mistakes. Nothing it says forms a contract or guarantee. Please confirm important details with our team."] },
        { h: "Client engagements", p: ["Projects and retainers are governed by a separate service agreement covering scope, payment terms, revisions, intellectual property and confidentiality."] },
        { h: "Liability", p: ["To the extent permitted by law, ThronZ Digital is not liable for indirect or consequential losses arising from use of this website."] },
      ]}
    />
  );
}
