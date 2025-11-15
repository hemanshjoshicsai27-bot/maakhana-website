import { Suspense } from 'react';
import { generatePersonalizedConfirmation } from '@/ai/flows/personalized-order-confirmation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MaakhanaLogo } from '@/components/icons';
import { CheckCircle2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

async function ConfirmationMessage({
  customerName,
  mothersName,
  thaliDetails,
  deliverySlot,
}: {
  [key: string]: string;
}) {
  const result = await generatePersonalizedConfirmation({
    customerName,
    mothersName,
    thaliDetails,
    deliverySlot,
  });

  return (
    <p className="mt-4 text-center text-muted-foreground">
      {result.confirmationMessage}
    </p>
  );
}

function ConfirmationSkeleton() {
    return (
        <div className="flex flex-col items-center gap-2 text-center">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
            <CardTitle className="font-headline text-2xl">Order Confirmed!</CardTitle>
            <CardDescription>Your order has been successfully placed.</CardDescription>
            <div className="mt-4 space-y-2 w-full">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6 mx-auto" />
                <Skeleton className="h-4 w-3/4 mx-auto" />
            </div>
        </div>
    )
}

export default function ConfirmationPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const params = {
    customerName: searchParams.customerName as string || 'Valued Customer',
    mothersName: searchParams.mothersName as string || '',
    thaliDetails: searchParams.thaliDetails as string || 'Your delicious thali',
    deliverySlot: searchParams.deliverySlot as string || 'your selected slot',
  };

  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
          <div className="mx-auto">
            <MaakhanaLogo />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <Suspense fallback={<ConfirmationSkeleton />}>
            <div className="flex flex-col items-center gap-2 text-center">
                <CheckCircle2 className="h-16 w-16 text-green-500" />
                <CardTitle className="font-headline text-2xl">Order Confirmed!</CardTitle>
                <CardDescription>Your order has been successfully placed.</CardDescription>
            </div>
            <ConfirmationMessage {...params} />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
