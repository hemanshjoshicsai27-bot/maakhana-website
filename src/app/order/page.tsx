'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { IndianRupee } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const addOns = [
  { id: 'extra-chapati', label: 'Extra Chapati (2 pcs)', price: 20 },
  { id: 'extra-sabzi', label: 'Extra Sabzi', price: 40 },
  { id: 'extra-rice', label: 'Extra Rice', price: 30 },
  { id: 'raita', label: 'Raita', price: 25 },
];

function OrderPageComponent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedAddOns, setSelectedAddOns] = useState<(typeof addOns[0])[]>([]);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const thaliName = searchParams.get('thaliName') || 'Your Thali';
  const thaliPrice = Number(searchParams.get('thaliPrice')) || 120;

  const addOnsTotal = selectedAddOns.reduce((total, item) => total + item.price, 0);
  const subtotal = thaliPrice + addOnsTotal;
  const finalTotal = subtotal - discount;

  const handleAddOnToggle = (addOn: typeof addOns[0], checked: boolean) => {
    setSelectedAddOns((prev) =>
      checked ? [...prev, addOn] : prev.filter((item) => item.id !== addOn.id)
    );
  };
  
  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'WELCOME100') {
      setDiscount(Math.min(subtotal, 100));
    } else if (couponCode.toUpperCase() === 'YUMMY200') {
      setDiscount(Math.min(subtotal, 200));
    } else {
      setDiscount(0);
    }
  };

  const handlePlaceOrder = () => {
    const allParams = Object.fromEntries(searchParams.entries());
    const thaliDetails = [thaliName, ...selectedAddOns.map(a => a.label)].join(', ');
    
    const params = new URLSearchParams({
      ...allParams,
      thaliDetails: thaliDetails,
    });
    router.push(`/confirmation?${params.toString()}`);
  };

  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Confirm Your Order</CardTitle>
          <CardDescription>
            You&apos;re almost there! Review your order details below.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold">Selected Thali</h3>
            <div className="mt-2 flex justify-between rounded-md border p-4">
              <span>{thaliName}</span>
              <span className="flex items-center font-medium"><IndianRupee size={14} />{thaliPrice.toFixed(2)}</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Add-ons</h3>
            <div className="mt-2 space-y-2">
              {addOns.map((addOn) => (
                <div key={addOn.id} className="flex items-center justify-between rounded-md border p-4">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={addOn.id}
                      onCheckedChange={(checked) => handleAddOnToggle(addOn, checked as boolean)}
                    />
                    <Label htmlFor={addOn.id} className="font-normal">{addOn.label}</Label>
                  </div>
                  <span className="flex items-center text-sm text-muted-foreground"><IndianRupee size={12} />{addOn.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold">Coupon Code</h3>
            <div className="mt-2 flex gap-2">
              <Input 
                placeholder="e.g., WELCOME100" 
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <Button variant="outline" onClick={handleApplyCoupon}>Apply</Button>
            </div>
          </div>

          <Separator />
          
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="flex items-center font-medium"><IndianRupee size={14} />{subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span className="text-muted-foreground">Discount</span>
                <span className="flex items-center font-medium">- <IndianRupee size={14} />{discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="flex items-center"><IndianRupee size={18} />{finalTotal.toFixed(2)}</span>
            </div>
          </div>

        </CardContent>
        <CardFooter>
          <Button className="w-full" size="lg" onClick={handlePlaceOrder}>
            Place Order
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function OrderPageSkeleton() {
    return (
        <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-14 w-full" />
                    </div>
                     <div className="space-y-2">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-14 w-full" />
                        <Skeleton className="h-14 w-full" />
                    </div>
                    <Separator />
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-6 w-full" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Skeleton className="h-12 w-full" />
                </CardFooter>
            </Card>
        </div>
    )
}

export default function OrderPage() {
    return (
        <Suspense fallback={<OrderPageSkeleton />}>
            <OrderPageComponent />
        </Suspense>
    )
}
