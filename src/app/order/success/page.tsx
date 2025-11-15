'use client';

import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {MaakhanaLogo} from '@/components/icons';
import {CheckCircle2} from 'lucide-react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';

export default function OrderSuccessPage() {
  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center text-center">
           <div className="mx-auto">
              <MaakhanaLogo />
            </div>
        </CardHeader>
        <CardContent className="flex flex-col items-center text-center">
          <CheckCircle2 className="h-16 w-16 text-green-500" />
          <CardTitle className="mt-4 font-headline text-2xl">Order Placed Successfully!</CardTitle>
          <p className="mt-4 text-muted-foreground">
            Your meal will be delivered in your selected slot. Maa is taking care — don’t worry 😊.
          </p>
          <Button asChild className="mt-8 w-full">
            <Link href="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
