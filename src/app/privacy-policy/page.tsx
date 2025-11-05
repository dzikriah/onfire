'use client';

import { PageHeader } from "@/components/page-header";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-1 flex-col">
       <PageHeader 
          title="Privacy Policy"
          subtitle="Last updated: November 5, 2025"
        />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="mx-auto max-w-4xl prose prose-lg">
            
            <p>Welcome to WorkAbroadly! We are committed to protecting your privacy and handling your data in an open and transparent manner. This privacy policy sets out how we collect, use, and safeguard your information.</p>

            <h2>1. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul>
                <li><strong>Personal Identification Information:</strong> Name, email address, etc., when you register an account.</li>
                <li><strong>Usage Data:</strong> Information on how you use the app, such as scenarios completed, chat history, and performance data.</li>
                <li><strong>User-Generated Content:</strong> Scenarios you create or responses you provide during simulations.</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>Your information is used to:</p>
            <ul>
                <li>Provide, operate, and maintain our services.</li>
                <li>Improve, personalize, and expand our services.</li>
                <li>Understand and analyze how you use our services to enhance user experience.</li>
                <li>Develop new products, services, features, and functionality.</li>
                <li>Communicate with you, either directly or through one of our partners, for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
            </ul>

            <h2>3. Data Sharing and Disclosure</h2>
            <p>We do not sell your personal data. We may share information with third-party vendors and service providers that perform services on our behalf, such as hosting and analytics. We may also disclose your information if required by law.</p>

            <h2>4. Data Security</h2>
            <p>We use a variety of security measures to protect your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure.</p>

            <h2>5. Your Data Rights</h2>
            <p>You have the right to access, update, or delete the information we have on you. Within the app, you can download a copy of all your data at any time from your profile settings.</p>

            <h2>6. Changes to This Policy</h2>
            <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>

            <h2>Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@workabroadly.com">privacy@workabroadly.com</a>.</p>
        </div>
      </div>
    </div>
  );
}
