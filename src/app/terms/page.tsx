import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-secondary/30">
      <div className="container mx-auto py-16 md:py-24">
        <Card className="mx-auto max-w-4xl">
          <CardHeader className="text-center">
            <CardTitle className="font-headline text-3xl md:text-4xl">Terms & Conditions</CardTitle>
            <CardDescription>Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-neutral mx-auto max-w-none dark:prose-invert">
            <p>
              Welcome to Maakhana! These Terms and Conditions (&quot;Terms&quot;) govern your use of our website, mobile applications, and services (collectively, the &quot;Service&quot;), which connect users with home chefs. By accessing or using our Service, you agree to be bound by these Terms.
            </p>
            
            <Separator className="my-6" />

            <h2 className="font-headline">1. Our Service</h2>
            <p>
              Maakhana provides a platform for home chefs (&quot;Chefs&quot;) to sell homemade meals to customers (&quot;Customers&quot;). We facilitate the ordering, payment, and delivery process but are not responsible for the preparation or quality of the food.
            </p>

            <h2 className="font-headline">2. Chef Obligations</h2>
            <ul>
              <li><strong>Compliance:</strong> Chefs must comply with all local food safety and hygiene regulations (including FSSAI guidelines in India).</li>
              <li><strong>Quality:</strong> Chefs must maintain high standards of quality, using fresh ingredients and preparing meals as described on their menu.</li>
              <li><strong>Conduct:</strong> Chefs must conduct themselves professionally and respectfully when interacting with Customers and Maakhana staff.</li>
            </ul>

            <h2 className="font-headline">3. Payment Terms</h2>
            <ul>
              <li><strong>For Customers:</strong> Payments for orders are processed through our platform at the time of ordering. All prices are listed in the local currency and are inclusive of applicable taxes.</li>
              <li><strong>For Chefs:</strong> Payouts will be made on a weekly basis, minus Maakhana&apos;s commission fee and any applicable taxes or transaction charges. The commission rate will be specified in your Chef Agreement.</li>
            </ul>
            
            <h2 className="font-headline">4. Cancellation and Refunds</h2>
            <p>
              Cancellation policies will be displayed at the time of order. Refunds for cancellations or quality issues are subject to Maakhana&apos;s Refund Policy and will be handled on a case-by-case basis. We reserve the right to issue refunds or credits at our sole discretion.
            </p>

            <h2 className="font-headline">5. Limitation of Liability</h2>
            <p>
              Maakhana is a platform provider. We are not liable for any issues arising from the food itself, including but not limited to food-borne illnesses, allergic reactions, or dissatisfaction with the quality. Any disputes regarding the food should be resolved directly with the Chef, although Maakhana may facilitate communication.
            </p>
            
            <h2 className="font-headline">6. Dispute Resolution</h2>
            <p>
              Any disputes arising out of these Terms or your use of the Service will be governed by the laws of India and subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.
            </p>
            
            <h2 className="font-headline">7. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page. Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
            </p>
            
            <h2 className="font-headline">8. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at <a href="mailto:support@maakhana.com">support@maakhana.com</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
