'use client';

import { PageHeader } from "@/components/page-header";

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-1 flex-col">
       <PageHeader 
          title="Terms of Service"
          subtitle="Last updated: November 5, 2025"
        />
       <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-4xl prose prose-lg">
            
            <p>Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the WorkAbroadly application (the "Service") operated by us.</p>

            <h2>1. Accounts</h2>
            <p>When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>

            <h2>2. Intellectual Property</h2>
            <p>The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of WorkAbroadly and its licensors. The Service is protected by copyright, trademark, and other laws of both the local and foreign countries.</p>

            <h2>3. User-Generated Content</h2>
            <p>Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, or other material ("Content"). You are responsible for the Content that you post on or through the Service, including its legality, reliability, and appropriateness.</p>
            <p>By posting Content on or through the Service, You represent and warrant that: (i) the Content is yours (you own it) and/or you have the right to use it and the right to grant us the rights and license as provided in these Terms, and (ii) that the posting of your Content on or through the Service does not violate the privacy rights, publicity rights, copyrights, contract rights or any other rights of any person or entity.</p>

            <h2>4. Prohibited Uses</h2>
            <p>You may use the Service only for lawful purposes and in accordance with the Terms. You agree not to use the Service:</p>
            <ul>
                <li>In any way that violates any applicable national or international law or regulation.</li>
                <li>To exploit, harm, or attempt to exploit or harm minors in any way by exposing them to inappropriate content or otherwise.</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail", "chain letter," "spam," or any other similar solicitation.</li>
            </ul>

            <h2>5. Termination</h2>
            <p>We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.</p>

            <h2>6. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of the jurisdiction, without regard to its conflict of law provisions.</p>
            
            <h2>Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at <a href="mailto:legal@workabroadly.com">legal@workabroadly.com</a>.</p>

        </div>
      </div>
    </div>
  );
}
