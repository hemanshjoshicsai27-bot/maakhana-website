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
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';

export const policySchema = z.object({
  agreeToPolicy: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the Home-Chef Policy.' }),
  }),
  consentToVerification: z.literal(true, {
    errorMap: () => ({ message: 'You must consent to background verification.' }),
  }),
});

export function PolicyStep() {
  const { control } = useFormContext();

  return (
    <div className="space-y-6">
      <FormField
        control={control}
        name="agreeToPolicy"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel>I agree to the Maakhana Home-Chef Policy.</FormLabel>
              <FormDescription>
                You can review the policy details here. 
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="link" className="p-1 h-auto">View Policy</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle>Maakhana Home-Chef Policy</DialogTitle>
                        <DialogDescription className="text-left pt-4 max-h-[60vh] overflow-y-auto">
                            <p className="font-bold">1. Food Safety & Hygiene:</p>
                            <p>All chefs must maintain a clean kitchen, use fresh ingredients, and follow FSSAI guidelines.</p>
                            <p className="font-bold mt-2">2. Quality Standards:</p>
                            <p>Meals must be prepared as per Maakhana's recipes and portion sizes to ensure consistency.</p>
                             <p className="font-bold mt-2">3. Payouts & Commissions:</p>
                            <p>Payouts are processed weekly. Maakhana charges a 20% commission on each order.</p>
                        </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
              </FormDescription>
              <FormMessage />
            </div>
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="consentToVerification"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel>I consent to background verification.</FormLabel>
              <FormDescription>
                We may conduct a background check for safety and compliance.
              </FormDescription>
              <FormMessage />
            </div>
          </FormItem>
        )}
      />
    </div>
  );
}
