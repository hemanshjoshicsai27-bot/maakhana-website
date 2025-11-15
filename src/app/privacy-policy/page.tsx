import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-secondary/30">
      <div className="container mx-auto py-16 md:py-24">
        <Card className="mx-auto max-w-4xl">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl md:text-4xl">Privacy Policy</CardTitle>
            <CardDescription>Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-neutral mx-auto max-w-none dark:prose-invert">
            <p>
              Your privacy is important to us. This Privacy Policy explains how Maakhana collects, uses, discloses, and safeguards your information when you use our website and services.
            </p>

            <Separator className="my-6" />

            <h2 className="font-headline">1. Information We Collect</h2>
            <p>We may collect personal information from you in a variety of ways, including:</p>
            <ul>
              <li><strong>Personal Data:</strong> Name, phone number, address, and email address that you voluntarily give to us when you register or place an order.</li>
              <li><strong>Chef Application Data:</strong> For home chefs, we collect additional information including age, kitchen details, government-issued ID, and photos for verification purposes.</li>
              <li><strong>Financial Data:</strong> Payment information required to process transactions. We use a third-party payment processor and do not store full credit card numbers.</li>
            </ul>

            <h2 className="font-headline">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Create and manage your account.</li>
              <li>Fulfill and manage orders, deliveries, and payments.</li>
              <li>For chefs, to conduct background and safety verifications.</li>
              <li>Communicate with you regarding your account or orders.</li>
              <li>Comply with legal and regulatory requirements.</li>
            </ul>

            <h2 className="font-headline">3. How We Store and Protect Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to help protect your personal information. Chef documents, including IDs and photos, are stored in a secure cloud environment with restricted access. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
            </p>

            <h2 className="font-headline">4. Data Retention</h2>
            <p>
              We will retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy, or to comply with our legal obligations, resolve disputes, and enforce our policies.
            </p>

            <h2 className="font-headline">5. User Rights</h2>
            <p>
              You have the right to access, update, or delete your personal information. You can review and change your information by logging into your account. For assistance with deleting your account, please contact us.
            </p>
            
            <h2 className="font-headline">6. Children&apos;s Privacy</h2>
            <p>
              Our services are not intended for use by children under the age of 18. We do not knowingly collect personal information from children under 18.
            </p>

            <h2 className="font-headline">7. Contact Us</h2>
            <p>
              If you have questions or comments about this Privacy Policy, please contact us at <a href="mailto:privacy@maakhana.com">privacy@maakhana.com</a>.
            </p>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
