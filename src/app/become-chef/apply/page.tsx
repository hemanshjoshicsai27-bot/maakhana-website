'use client';
import { useState, useTransition } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

import { PersonalDetailsStep, personalDetailsSchema } from '@/components/chef/apply/personal-details-step';
import { KitchenDetailsStep, kitchenDetailsSchema } from '@/components/chef/apply/kitchen-details-step';
import { DocumentUploadStep, documentUploadSchema } from '@/components/chef/apply/document-upload-step';
import { PolicyStep, policySchema } from '@/components/chef/apply/policy-step';

// Combine all schemas
const applicationSchema = personalDetailsSchema.merge(kitchenDetailsSchema).merge(documentUploadSchema).merge(policySchema);

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const steps = [
  { id: 1, title: 'Personal Details', component: PersonalDetailsStep, schema: personalDetailsSchema },
  { id: 2, title: 'Kitchen & Availability', component: KitchenDetailsStep, schema: kitchenDetailsSchema },
  { id: 3, title: 'Document Uploads', component: DocumentUploadStep, schema: documentUploadSchema },
  { id: 4, title: 'Policies & Submission', component: PolicyStep, schema: policySchema },
];

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { toast } = useToast();

  const methods = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      age: undefined,
      phone: '',
      alternatePhone: '',
      address: '',
      pin: '',
      city: '',
      preferredLanguage: 'English',
      kitchenType: 'home dedicated',
      cookingExperience: undefined,
      cuisineSpecialties: [],
      dailyCapacity: undefined,
      availability: [],
      hasFoodHygieneCertificate: false,
      selfieUrl: '',
      idUrlFront: '',
      idUrlBack: '',
      kitchenPhotos: [],
      agreeToPolicy: false,
      consentToVerification: false,
    },
  });

  const CurrentStepComponent = steps[currentStep].component;

  const handleNext = async () => {
    const currentSchema = steps[currentStep].schema;
    const result = await methods.trigger(Object.keys(currentSchema.shape) as any);
    if (result) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };
  
  const onSubmit = async (data: ApplicationFormValues) => {
    startTransition(async () => {
      try {
        const response = await fetch('/api/chefs/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Something went wrong.');
        }
        
        router.push('/become-chef/thanks');

      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Submission Failed',
          description: error.message || 'Could not submit your application. Please try again.',
        });
      }
    });
  };
  
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="container py-12 md:py-16">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="w-full bg-muted rounded-full h-2.5 mb-4">
              <motion.div 
                className="bg-primary h-2.5 rounded-full" 
                style={{ width: `${progress}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              />
          </div>
          <CardTitle className="font-headline text-2xl">
            Step {currentStep + 1}: {steps[currentStep].title}
          </CardTitle>
          <CardDescription>
            Join our community of home chefs. Let's get to know you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
              <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CurrentStepComponent />
                  </motion.div>
              </AnimatePresence>

              <div className="flex justify-between pt-4">
                <Button type="button" variant="outline" onClick={handleBack} disabled={currentStep === 0}>
                  Back
                </Button>
                {currentStep < steps.length - 1 ? (
                  <Button type="button" onClick={handleNext}>
                    Next
                  </Button>
                ) : (
                  <Button type="submit" disabled={isPending}>
                    {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Submit Application
                  </Button>
                )}
              </div>
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </div>
  );
}
