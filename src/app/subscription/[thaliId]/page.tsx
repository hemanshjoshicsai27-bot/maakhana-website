'use client';

import {useState} from 'react';
import {useRouter, useParams} from 'next/navigation';
import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import Image from 'next/image';
import {notFound} from 'next/navigation';

import {Button} from '@/components/ui/button';
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card';
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form';
import {RadioGroup, RadioGroupItem} from '@/components/ui/radio-group';
import {Input} from '@/components/ui/input';
import {Checkbox}from '@/components/ui/checkbox';
import {useToast} from '@/hooks/use-toast';
import {IndianRupee, Loader2} from 'lucide-react';
import {Separator} from '@/components/ui/separator';

import {subscriptions, addOns} from '@/lib/data';
import {PlaceHolderImages} from '@/lib/placeholder-images';

const orderSchema = z.object({
  mealPlan: z.enum(['3-meal', '30-meal'], {required_error: 'Please select a meal plan.'}),
  deliveryTime: z.enum(['Lunch', 'Dinner'], {required_error: 'Please select a delivery time.'}),
  address: z.string().min(10, {message: 'Please enter a complete address.'}),
  phone: z.string().regex(/^\d{10}$/, {message: 'Please enter a valid 10-digit phone number.'}),
  selectedAddOns: z.array(z.string()).optional(),
  couponCode: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export default function ThaliDetailPage() {
  const router = useRouter();
  const params = useParams();
  const {toast} = useToast();
  const {thaliId} = params;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const thali = subscriptions.find(sub => sub.id === thaliId);

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      address: '',
      phone: '',
      selectedAddOns: [],
      couponCode: '',
    },
  });

  if (!thali) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === thali.imageId);

  async function onSubmit(values: OrderFormValues) {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/order/create', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          thaliId: thali?.id,
          thaliName: thali?.name,
          ...values,
        }),
      });
      
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Something went wrong. Please try again.');
      }

      const queryParams = new URLSearchParams({
          orderId: result.orderId,
          customerName: 'Valued Customer',
          thaliDetails: thali?.name || 'Your Thali',
          deliverySlot: values.deliveryTime
      });

      router.push(`/confirmation?${queryParams.toString()}`);

    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'Failed to place order.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="container py-12 md:py-16">
      <Card className="mx-auto max-w-4xl">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-video md:aspect-auto">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover md:rounded-l-lg"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
          <div className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{thali.name}</CardTitle>
              <CardDescription>{thali.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Meal Plan */}
                  <FormField
                    control={form.control}
                    name="mealPlan"
                    render={({field}) => (
                      <FormItem>
                        <FormLabel>Meal Plan</FormLabel>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2">
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <RadioGroupItem value="3-meal" id="3-meal" />
                            </FormControl>
                            <FormLabel htmlFor="3-meal" className="font-normal">
                              3-Meal Plan
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <RadioGroupItem value="30-meal" id="30-meal" />
                            </FormControl>
                            <FormLabel htmlFor="30-meal" className="font-normal">
                              30-Meal Plan
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Delivery Time */}
                  <FormField
                    control={form.control}
                    name="deliveryTime"
                    render={({field}) => (
                      <FormItem>
                        <FormLabel>Delivery Time</FormLabel>
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2">
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <RadioGroupItem value="Lunch" id="lunch" />
                            </FormControl>
                            <FormLabel htmlFor="lunch" className="font-normal">
                              Lunch (12-2 PM)
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <RadioGroupItem value="Dinner" id="dinner" />
                            </FormControl>
                            <FormLabel htmlFor="dinner" className="font-normal">
                              Dinner (7-9 PM)
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Address */}
                  <FormField
                    control={form.control}
                    name="address"
                    render={({field}) => (
                      <FormItem>
                        <FormLabel>Delivery Address</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full delivery address" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Phone */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({field}) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="10-digit number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator />

                  {/* Add-ons */}
                  <FormField
                    control={form.control}
                    name="selectedAddOns"
                    render={() => (
                      <FormItem>
                        <div className="mb-4">
                          <FormLabel>Add-ons</FormLabel>
                        </div>
                        {addOns.map(item => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="selectedAddOns"
                            render={({field}) => {
                              return (
                                <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item.id)}
                                      onCheckedChange={checked => {
                                        return checked
                                          ? field.onChange([...(field.value || []), item.id])
                                          : field.onChange(field.value?.filter(value => value !== item.id));
                                      }}
                                    />
                                  </FormControl>
                                  <div className="w-full flex justify-between">
                                    <FormLabel className="font-normal">{item.label}</FormLabel>
                                    <span className="flex items-center text-sm text-muted-foreground">
                                      <IndianRupee size={12} />
                                      {item.price.toFixed(2)}
                                    </span>
                                  </div>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Coupon Code */}
                  <FormField
                    control={form.control}
                    name="couponCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Coupon Code</FormLabel>
                        <div className="flex gap-2">
                           <FormControl>
                              <Input placeholder="e.g., WELCOME100" {...field} />
                           </FormControl>
                           <Button type="button" variant="outline">Apply</Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin" /> : 'Place Order'}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
}
