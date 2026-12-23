import type { Metadata } from "next";
import LegalPage from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { h: "Who we are", p: ["ThronZ Digital is a full-service digital agency. Contact details will be published here before launch."] },
        { h: "What we collect", p: ["Details you submit through our forms, AI assistant hand-over or audit report request: for example your name, email, company, website, industry, services of interest, budget range and message.", "Website URLs you submit to the free AI audit, and the public information we fetch from those sites to produce the report.", "Chat messages you send to the THRONZ AI Assistant. These are kept in your browser tab only, unless you choose to send them to our team with your contact details."] },
        { h: "How we use it", p: ["To reply to you, prepare proposals and audits, and improve our services. We don’t sell your personal data."] },
        { h: "Service providers", p: ["Depending on configuration, submissions may be processed by providers such as our database host, CRM, email delivery service, automation platform and AI model provider. A list of active providers will be published here before launch."] },
        { h: "Retention", p: ["We keep enquiry data only as long as needed for the purposes above, or as required by law. You can ask us to delete it at any time."] },
        { h: "Your rights", p: ["Depending on where you live, you may have rights to access, correct, delete or object to the processing of your data. Contact us to exercise them."] },
        { h: "Cookies and analytics", p: ["This site does not currently set analytics or advertising cookies. If that changes, this policy will be updated and consent requested where required."] },
      ]}
    />
  );
}
