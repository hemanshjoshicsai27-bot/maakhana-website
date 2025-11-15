'use client';
import { useFormContext } from 'react-hook-form';
import { z } from 'zod';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export const personalDetailsSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters.'),
  age: z.coerce.number().min(21, 'You must be at least 21 years old.').max(80, 'Age seems a bit high.'),
  phone: z.string().regex(/^\d{10}$/, 'Please enter a valid 10-digit phone number.'),
  alternatePhone: z.string().optional(),
  address: z.string().min(10, 'Please enter a complete address.'),
  pin: z.string().regex(/^\d{6}$/, 'Please enter a valid 6-digit PIN code.'),
  city: z.string().min(2, 'City is required.'),
  preferredLanguage: z.enum(['Hindi', 'English']),
});

export function PersonalDetailsStep() {
  const { control } = useFormContext();

  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
            control={control}
            name="fullName"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                <Input placeholder="e.g., Priya Sharma" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={control}
            name="age"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Age</FormLabel>
                <FormControl>
                <Input type="number" placeholder="Your age" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
            control={control}
            name="phone"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                <Input type="tel" placeholder="10-digit number" {...field} />
                </FormControl>
                <FormDescription>We will send an OTP for verification.</FormDescription>
                <FormMessage />
            </FormItem>
            )}
        />
         <FormField
            control={control}
            name="alternatePhone"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Alternate Phone (Optional)</FormLabel>
                <FormControl>
                <Input type="tel" placeholder="Another number" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
       </div>

        <FormField
            control={control}
            name="address"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Full Address</FormLabel>
                <FormControl>
                <Input placeholder="House No, Street, Landmark" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
                control={control}
                name="city"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                    <Input placeholder="e.g., Jaipur" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={control}
                name="pin"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>PIN Code</FormLabel>
                    <FormControl>
                    <Input placeholder="e.g., 302020" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
        </div>
       
        <FormField
            control={control}
            name="preferredLanguage"
            render={({ field }) => (
                <FormItem className="space-y-3">
                <FormLabel>Preferred Language</FormLabel>
                <FormControl>
                    <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex gap-4"
                    >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                        <RadioGroupItem value="English" />
                        </FormControl>
                        <FormLabel className="font-normal">English</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                        <RadioGroupItem value="Hindi" />
                        </FormControl>
                        <FormLabel className="font-normal">Hindi</FormLabel>
                    </FormItem>
                    </RadioGroup>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />

    </div>
  );
}
