'use server';

/**
 * @fileOverview Expands on the founder's bio with tailored milestones.
 *
 * - expandFounderBio - A function that handles the expansion of the founder's bio.
 * - ExpandFounderBioInput - The input type for the expandFounderBio function.
 * - ExpandFounderBioOutput - The return type for the expandFounderBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExpandFounderBioInputSchema = z.object({
  founderDescription: z
    .string()
    .describe('A short, existing description of the founder.'),
});
export type ExpandFounderBioInput = z.infer<typeof ExpandFounderBioInputSchema>;

const ExpandFounderBioOutputSchema = z.object({
  expandedBio: z
    .string()
    .describe('An expanded bio of the founder, including tailored milestones.'),
});
export type ExpandFounderBioOutput = z.infer<typeof ExpandFounderBioOutputSchema>;

export async function expandFounderBio(input: ExpandFounderBioInput): Promise<ExpandFounderBioOutput> {
  return expandFounderBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'expandFounderBioPrompt',
  input: {schema: ExpandFounderBioInputSchema},
  output: {schema: ExpandFounderBioOutputSchema},
  prompt: `You are an expert at writing compelling founder biographies. Given the
following short description of a founder, expand it to include details about
their background, expertise, and significant milestones and achievements.
The expanded bio should be engaging and inspire confidence in the founder's
capabilities.

Short Description: {{{founderDescription}}}

Expanded Bio: `,
});

const expandFounderBioFlow = ai.defineFlow(
  {
    name: 'expandFounderBioFlow',
    inputSchema: ExpandFounderBioInputSchema,
    outputSchema: ExpandFounderBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
