'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter, useSearchParams } from 'next/navigation';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { MaakhanaLogo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().regex(/^\d{10}$/, { message: 'Please enter a valid 10-digit phone number.' }),
  mothersName: z.string().optional(),
  address: z.string().min(10, { message: 'Please enter a complete address.' }),
  deliverySlot: z.enum(['Lunch', 'Dinner'], { required_error: 'Please select a delivery slot.' }),
});

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const thaliName = searchParams.get('thaliName');
  const thaliPrice = searchParams.get('thaliPrice');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      mothersName: '',
      address: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const params = new URLSearchParams({
      ...values,
      mothersName: values.mothersName || '',
    });
    if (thaliName) params.set('thaliName', thaliName);
    if (thaliPrice) params.set('thaliPrice', thaliPrice);

    router.push(`/order?${params.toString()}`);
  }

  return (
    <div className="container flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
            <div className="mx-auto">
              <MaakhanaLogo />
            </div>
          <CardTitle className="font-headline text-2xl">Just one more step</CardTitle>
          <CardDescription>
            Let&apos;s get your details for a homely meal delivery.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Priya Singh" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="10-digit number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <FormField
                control={form.control}
                name="mothersName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mother’s Name (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Mrs. Sharma" {...field} />
                    </FormControl>
                    <FormDescription>
                      We&apos;d love to add a more personal touch to our messages.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Your full delivery address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deliverySlot"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Preferred Delivery Slot</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Lunch" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Lunch (12:00 PM - 2:00 PM)
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Dinner" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Dinner (7:00 PM - 9:00 PM)
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button type="submit" className="w-full">Continue to Order</Button>

              <div className="relative my-4">
                <Separator />
                <p className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">OR</p>
              </div>

               <Button variant="outline" className="w-full" type="button">
                Sign In with Google
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
