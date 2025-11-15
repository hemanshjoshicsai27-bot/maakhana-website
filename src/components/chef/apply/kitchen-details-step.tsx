'use client';
import { useFormContext } from 'react-hook-form';
import { z } from 'zod';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';

const CUISINES = ["North Indian", "South Indian", "Rajasthani", "Continental", "Healthy/Salads"];
const AVAILABILITY = ["Lunch", "Dinner"];

export const kitchenDetailsSchema = z.object({
  kitchenType: z.enum(['home dedicated', 'shared']),
  cookingExperience: z.coerce.number().min(0, 'Experience cannot be negative.').max(50, "That's a lot of experience!"),
  cuisineSpecialties: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'You have to select at least one specialty.',
  }),
  dailyCapacity: z.coerce.number().min(5, 'Minimum capacity is 5 meals/day.'),
  availability: z.array(z.string()).refine(value => value.some(item => item), {
    message: 'Please select at least one time slot.',
  }),
  hasFoodHygieneCertificate: z.boolean(),
});

export function KitchenDetailsStep() {
  const { control } = useFormContext();

  return (
    <div className="space-y-8">
      <FormField
        control={control}
        name="kitchenType"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Kitchen Type</FormLabel>
             <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2">
                <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="home dedicated" /></FormControl><FormLabel className="font-normal">Home Dedicated</FormLabel></FormItem>
                <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="shared" /></FormControl><FormLabel className="font-normal">Shared</FormLabel></FormItem>
            </RadioGroup>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="cookingExperience"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cooking Experience (Years)</FormLabel>
              <FormControl><Input type="number" placeholder="e.g., 5" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="dailyCapacity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Daily Capacity (Meals/Day)</FormLabel>
              <FormControl><Input type="number" placeholder="e.g., 20" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="cuisineSpecialties"
        render={() => (
          <FormItem>
            <FormLabel>Cuisine Specialties</FormLabel>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              {CUISINES.map((item) => (
                <FormField
                  key={item}
                  control={control}
                  name="cuisineSpecialties"
                  render={({ field }) => (
                    <FormItem key={item} className="flex items-center space-x-2">
                      <FormControl><Checkbox checked={field.value?.includes(item)} onCheckedChange={(checked) => checked ? field.onChange([...field.value, item]) : field.onChange(field.value?.filter(v => v !== item))} /></FormControl>
                      <FormLabel className="font-normal">{item}</FormLabel>
                    </FormItem>
                  )}
                />
              ))}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={control}
        name="availability"
        render={() => (
          <FormItem>
            <FormLabel>Preferred Time Slots</FormLabel>
            <div className="flex gap-4 pt-2">
              {AVAILABILITY.map((item) => (
                <FormField
                  key={item}
                  control={control}
                  name="availability"
                  render={({ field }) => (
                     <FormItem key={item} className="flex items-center space-x-2">
                      <FormControl><Checkbox checked={field.value?.includes(item)} onCheckedChange={(checked) => checked ? field.onChange([...field.value, item]) : field.onChange(field.value?.filter(v => v !== item))} /></FormControl>
                      <FormLabel className="font-normal">{item}</FormLabel>
                    </FormItem>
                  )}
                />
              ))}
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

       <FormField
        control={control}
        name="hasFoodHygieneCertificate"
        render={({ field }) => (
          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <FormLabel>Do you have a food hygiene certificate?</FormLabel>
            </div>
            <FormControl>
              <Switch checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
}
