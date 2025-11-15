'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized order confirmation messages,
 * incorporating the customer's mother's name if available to enhance the feeling of a homely, caring service.
 *
 * - generatePersonalizedConfirmation - A function that generates a personalized order confirmation message.
 * - PersonalizedConfirmationInput - The input type for the generatePersonalizedConfirmation function.
 * - PersonalizedConfirmationOutput - The return type for the generatePersonalizedConfirmation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedConfirmationInputSchema = z.object({
  customerName: z.string().describe('The name of the customer.'),
  mothersName: z.string().optional().describe('The name of the customer’s mother, if provided.'),
  thaliDetails: z.string().describe('Details of the thali ordered.'),
  deliverySlot: z.string().describe('The selected delivery slot (Lunch or Dinner).'),
});
export type PersonalizedConfirmationInput = z.infer<typeof PersonalizedConfirmationInputSchema>;

const PersonalizedConfirmationOutputSchema = z.object({
  confirmationMessage: z.string().describe('The personalized order confirmation message.'),
});
export type PersonalizedConfirmationOutput = z.infer<typeof PersonalizedConfirmationOutputSchema>;

export async function generatePersonalizedConfirmation(
  input: PersonalizedConfirmationInput
): Promise<PersonalizedConfirmationOutput> {
  return personalizedConfirmationFlow(input);
}

const personalizedConfirmationPrompt = ai.definePrompt({
  name: 'personalizedConfirmationPrompt',
  input: {schema: PersonalizedConfirmationInputSchema},
  output: {schema: PersonalizedConfirmationOutputSchema},
  prompt: `You are a helpful assistant that crafts personalized order confirmation messages for Maakhana, a homely meal delivery service.

  Generate a warm, emotional, and comforting message to confirm the customer's order. 
  Use a tone that conveys homely love, simplicity, trust, and comfort from "Maa ke haath ka khana".

  Here are the order details:
  - Customer Name: {{{customerName}}}
  - Thali Details: {{{thaliDetails}}}
  - Delivery Slot: {{{deliverySlot}}}

  {{#if mothersName}}
  Incorporate the customer's mother's name ({{{mothersName}}}) into the message to make it more personal.
  Example: "Your meal will be delivered in your selected slot.  {{{mothersName}}} is taking care — don’t worry 😊"
  {{else}}
  If the mother's name is not provided, use a generic confirmation message.
  Example: "Your meal will be delivered in your selected slot. Maa is taking care — don’t worry 😊"
  {{/if}}
  `,
});

const personalizedConfirmationFlow = ai.defineFlow(
  {
    name: 'personalizedConfirmationFlow',
    inputSchema: PersonalizedConfirmationInputSchema,
    outputSchema: PersonalizedConfirmationOutputSchema,
  },
  async input => {
    const {output} = await personalizedConfirmationPrompt(input);
    return output!;
  }
);
