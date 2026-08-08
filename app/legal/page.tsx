"use client";

import { Scale } from "lucide-react";
import { LegalPage } from "@/components/ui/legal-page";

export default function LegalNoticePage() {
  return (
    <LegalPage
      icon={Scale}
      kicker="Legal"
      title="Legal Notice"
      updated="August 7, 2026"
      intro="This page contains general legal information about ExResum and how our policies fit together. For the specifics, see our Privacy Policy and Terms of Service."
      sections={[
        {
          heading: "1. About ExResum",
          body: [
            "ExResum is an AI-powered resume builder that helps you create modern, ATS-friendly resumes. This site and the ExResum service are operated with the policies linked below governing your use of them.",
          ],
        },
        {
          heading: "2. Our Policies",
          body: [
            "Privacy Policy — explains what personal data we collect, how we use it, and your rights over it.",
            "Terms of Service — the rules for using ExResum, including billing, cancellations, and acceptable use.",
            "Together, these documents make up the legal agreement between you and ExResum. If there's ever a conflict between this page and either of those, the Privacy Policy and Terms of Service govern.",
          ],
        },
        {
          heading: "3. Intellectual Property",
          body: [
            "The ExResum name, logo, templates, and platform are the property of ExResum and may not be copied, resold, or redistributed without permission. You retain ownership of the resume content you create using our tools.",
          ],
        },
        {
          heading: "4. Governing Law",
          body: [
            "These policies are governed by applicable law in the jurisdiction where ExResum operates, without regard to conflict-of-law principles. Nothing here limits any statutory rights you may have as a consumer where you live.",
          ],
        },
        {
          heading: "5. Contact",
          body: [
            "For any legal questions, requests, or notices, contact us at support@exresum.com.",
          ],
        },
      ]}
    />
  );
}
