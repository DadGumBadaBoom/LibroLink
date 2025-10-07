'use server';

/**
 * @fileOverview An AI agent to confirm loan requests for library books.
 *
 * - confirmLoanRequest - A function that confirms a loan request based on book availability and user eligibility.
 * - ConfirmLoanRequestInput - The input type for the confirmLoanRequest function.
 * - ConfirmLoanRequestOutput - The return type for the confirmLoanRequest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ConfirmLoanRequestInputSchema = z.object({
  bookTitle: z.string().describe('The title of the book being requested.'),
  userEligibility: z.string().describe('A string of the users eligibility to borrow books.'),
  bookAvailability: z.string().describe('A string of the books availability to borrow.'),
});

export type ConfirmLoanRequestInput = z.infer<typeof ConfirmLoanRequestInputSchema>;

const ConfirmLoanRequestOutputSchema = z.object({
  confirmationStatus: z.string().describe('Confirmation status of the loan request (approved or denied).'),
  reason: z.string().describe('Reason for the confirmation status.'),
});

export type ConfirmLoanRequestOutput = z.infer<typeof ConfirmLoanRequestOutputSchema>;

export async function confirmLoanRequest(input: ConfirmLoanRequestInput): Promise<ConfirmLoanRequestOutput> {
  return confirmLoanRequestFlow(input);
}

const confirmLoanRequestPrompt = ai.definePrompt({
  name: 'confirmLoanRequestPrompt',
  input: {schema: ConfirmLoanRequestInputSchema},
  output: {schema: ConfirmLoanRequestOutputSchema},
  prompt: `You are a helpful librarian confirming or denying book loan requests.

  Based on the book availability and user eligibility, determine whether to approve or deny the loan request.

  Book Title: {{{bookTitle}}}
  User Eligibility: {{{userEligibility}}}
  Book Availability: {{{bookAvailability}}}

  Consider:
  - Whether the user is eligible to borrow books.
  - Whether the book is currently available.

  Output a JSON object with the "confirmationStatus" (either "approved" or "denied") and a "reason" for the decision.
  {
    "confirmationStatus": "approved" | "denied",
    "reason": "Explanation here"
  }`,
});

const confirmLoanRequestFlow = ai.defineFlow(
  {
    name: 'confirmLoanRequestFlow',
    inputSchema: ConfirmLoanRequestInputSchema,
    outputSchema: ConfirmLoanRequestOutputSchema,
  },
  async input => {
    const {output} = await confirmLoanRequestPrompt(input);
    return output!;
  }
);
