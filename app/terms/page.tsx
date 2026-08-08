"use client";

import { FileText } from "lucide-react";
import { LegalPage } from "@/components/ui/legal-page";

export default function TermsPage() {
  return (
    <LegalPage
      icon={FileText}
      kicker="Terms"
      title="Terms of Service"
      updated="August 7, 2026"
      intro="These Terms of Service ('Terms') govern your use of ExResum. By creating an account or using the resume builder, you agree to these Terms."
      sections={[
        {
          heading: "1. Using ExResum",
          body: [
            "You must be at least 16 years old to use ExResum. You're responsible for the accuracy of the information you put into your resume and for keeping your account credentials secure.",
            "You agree not to use the service to create fraudulent documents, misrepresent your identity or qualifications, or violate any applicable law.",
          ],
        },
        {
          heading: "2. Plans & Billing",
          body: [
            "The Basic plan is free and includes limited templates and TXT downloads. The Pro trial is billed at $1.95 for 14 days, after which it renews automatically at $25.95 every 4 weeks unless cancelled. The Annual plan bills at $5.95/month, charged annually.",
            "You can cancel anytime from your account settings. Cancelling stops future renewals; you keep paid access until the end of the period you already paid for. We don't provide partial refunds for unused time except where required by law.",
          ],
        },
        {
          heading: "3. Your Content",
          body: [
            "You retain ownership of the resume content you create. By using the service, you grant us a limited license to store and process that content solely to provide the builder, AI suggestions, and downloads to you.",
            "You're solely responsible for the content of your resume, including its truthfulness and how it's used in job applications.",
          ],
        },
        {
          heading: "4. AI-Generated Suggestions",
          body: [
            "ExResum's AI writing assistant and ATS checker provide suggestions to speed up your workflow. They are not guarantees of interview success, ATS pass rates, or job offers, and you should review all suggested content before using it.",
          ],
        },
        {
          heading: "5. Intellectual Property",
          body: [
            "The ExResum name, templates, design, and software are owned by ExResum and protected by intellectual property laws. You may not copy, resell, or redistribute the templates or platform itself.",
          ],
        },
        {
          heading: "6. Termination",
          body: [
            "You may stop using ExResum and delete your account at any time. We may suspend or terminate accounts that violate these Terms, abuse the service, or engage in fraudulent activity.",
          ],
        },
        {
          heading: "7. Disclaimer & Limitation of Liability",
          body: [
            "ExResum is provided 'as is' without warranties of any kind. To the maximum extent permitted by law, ExResum is not liable for indirect, incidental, or consequential damages arising from your use of the service, including hiring outcomes.",
          ],
        },
        {
          heading: "8. Changes to These Terms",
          body: [
            "We may update these Terms occasionally. Continued use of ExResum after changes take effect means you accept the updated Terms.",
          ],
        },
      ]}
    />
  );
}
