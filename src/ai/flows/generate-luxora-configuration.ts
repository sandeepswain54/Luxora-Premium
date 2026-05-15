'use server';
/**
 * @fileOverview An AI business advisor flow that analyzes project details and recommends Luxora configurations and pricing tiers.
 *
 * - generateLuxoraConfiguration - A function that handles the Luxora configuration recommendation process.
 * - GenerateLuxoraConfigurationInput - The input type for the generateLuxoraConfiguration function.
 * - GenerateLuxoraConfigurationOutput - The return type for the generateLuxoraConfiguration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLuxoraConfigurationInputSchema = z.object({
  projectDescription: z
    .string()
    .describe("A detailed description of the client's project, including its goals, industry, and current status."),
  projectScope: z
    .string()
    .describe('The intended scope of the project, e.g., "small startup", "mid-sized enterprise", "large-scale deployment".'),
  budget: z.string().optional().describe("An optional indication of the client's budget for the SaaS solution."),
  keyFeaturesNeeded: z
    .array(z.string())
    .describe('An array of key features the client is looking for in a SaaS solution.'),
  targetAudience: z.string().describe("Description of the primary users or customers for the client's project."),
  currentChallenges: z.string().describe('Any specific challenges the client is currently facing that Luxora could help solve.'),
});
export type GenerateLuxoraConfigurationInput = z.infer<typeof GenerateLuxoraConfigurationInputSchema>;

const GenerateLuxoraConfigurationOutputSchema = z.object({
  recommendedConfiguration: z.string().describe("A detailed description of the recommended Luxora configuration, explaining why it's suitable."),
  pricingTier: z.string().describe('The suggested Luxora pricing tier (e.g., "Basic", "Standard", "Premium", "Enterprise").'),
  justification: z.string().describe('A brief explanation for the recommended configuration and pricing tier.'),
  featuresIncluded: z.array(z.string()).describe('A list of key Luxora features included in the recommended configuration.'),
});
export type GenerateLuxoraConfigurationOutput = z.infer<typeof GenerateLuxoraConfigurationOutputSchema>;

export async function generateLuxoraConfiguration(
  input: GenerateLuxoraConfigurationInput
): Promise<GenerateLuxoraConfigurationOutput> {
  return generateLuxoraConfigurationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLuxoraConfigurationPrompt',
  input: {schema: GenerateLuxoraConfigurationInputSchema},
  output: {schema: GenerateLuxoraConfigurationOutputSchema},
  prompt: `You are an expert business advisor for Luxora, a premium futuristic SaaS platform. Your task is to analyze client project details and recommend the most suitable Luxora configurations and a corresponding pricing tier.

Here are the client's project details:

Project Description: {{{projectDescription}}}
Project Scope: {{{projectScope}}}
Budget: {{{budget}}}
Key Features Needed: {{#each keyFeaturesNeeded}}- {{{this}}}\n{{/each}}
Target Audience: {{{targetAudience}}}
Current Challenges: {{{currentChallenges}}}

Based on this information, provide a detailed recommendation for the Luxora configuration, the appropriate pricing tier (e.g., "Basic", "Standard", "Premium", "Enterprise"), a clear justification for your choice, and a list of key Luxora features that would be included in this recommendation.

Ensure your recommendations are precise, tailored to the client's needs, and highlight how Luxora can solve their challenges.`,
});

const generateLuxoraConfigurationFlow = ai.defineFlow(
  {
    name: 'generateLuxoraConfigurationFlow',
    inputSchema: GenerateLuxoraConfigurationInputSchema,
    outputSchema: GenerateLuxoraConfigurationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
