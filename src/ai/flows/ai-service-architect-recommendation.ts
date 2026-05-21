'use server';
/**
 * @fileOverview An AI-powered tool that analyzes a user's business needs to recommend the most cost-effective IT and software infrastructure bundles.
 *
 * - aiServiceArchitectRecommendation - A function that handles the service recommendation process.
 * - AiServiceArchitectRecommendationInput - The input type for the aiServiceArchitectRecommendation function.
 * - AiServiceArchitectRecommendationOutput - The return type for the aiServiceArchitectRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiServiceArchitectRecommendationInputSchema = z.object({
  businessNeeds: z.string().describe("A detailed description of the client's current business needs and challenges."),
  businessGoals: z.string().describe("A detailed description of the client's future business goals and aspirations."),
  budgetRange: z.string().optional().describe("The client's estimated budget range for IT/software services (e.g., 'startup budget', 'mid-range', 'enterprise-level')."),
  industry: z.string().optional().describe("The client's industry (e.g., 'e-commerce', 'healthcare', 'manufacturing')."),
});
export type AiServiceArchitectRecommendationInput = z.infer<typeof AiServiceArchitectRecommendationInputSchema>;

const RecommendedServiceSchema = z.object({
  category: z.enum(['IT Services', 'Software Services']).describe("The category of the recommended service."),
  serviceName: z.string().describe("The specific name of the recommended service, chosen strictly from the provided list of ARYA services."),
  description: z.string().describe("A brief explanation of why this service is recommended for the client's needs."),
});

const PricingBundleSchema = z.object({
  bundleName: z.string().describe("A descriptive name for the pricing bundle (e.g., 'Startup Essentials', 'Growth Package')."),
  estimatedPrice: z.string().describe("An estimated pricing range for this bundle (e.g., '$1,500 - $3,000/month', 'Custom Quote', 'Starting from $500')."),
  servicesIncluded: z.array(z.string()).describe("An array of specific service names included in this bundle, chosen strictly from the provided list of ARYA services."),
  benefits: z.string().describe("A concise summary of the key benefits of this pricing bundle."),
});

const AiServiceArchitectRecommendationOutputSchema = z.object({
  recommendations: z.array(RecommendedServiceSchema).describe("A list of recommended IT and software services tailored to the client's needs."),
  pricingBundles: z.array(PricingBundleSchema).describe("A list of 2-3 estimated pricing bundles, combining recommended services into cost-effective packages."),
});
export type AiServiceArchitectRecommendationOutput = z.infer<typeof AiServiceArchitectRecommendationOutputSchema>;

export async function aiServiceArchitectRecommendation(input: AiServiceArchitectRecommendationInput): Promise<AiServiceArchitectRecommendationOutput> {
  return aiServiceArchitectRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiServiceArchitectRecommendationPrompt',
  input: { schema: AiServiceArchitectRecommendationInputSchema },
  output: { schema: AiServiceArchitectRecommendationOutputSchema },
  prompt: `You are an Intelligent Service Architect for ARYA, a premium tech agency. Your goal is to analyze a client's business needs and goals to recommend the most cost-effective IT and software infrastructure bundles.

Here are the available services from ARYA:

IT Services:
- IT Support & Troubleshooting
- Network Setup & Configuration
- CCTV Monitoring Solutions
- Server Administration
- Cloud Migration
- Cybersecurity Services
- Email Setup
- Domain & Hosting Management
- Technical Support
- Infrastructure Monitoring

Software Services:
- Custom Website Development
- SaaS Development
- Web App Development
- Mobile App Development
- UI/UX Design
- API Development
- CRM/ERP Systems
- Dashboard Development
- Workflow Automation
- AI Integrations

Based on the client's input, provide a set of tailored recommendations for IT and software solutions, selecting specific service names *only* from the provided list above. Then, propose 2-3 distinct pricing bundles that combine these services into cost-effective packages. *Ensure services included in bundles are also from the provided list.* Ensure the recommendations and bundles align with the client's stated budget and industry if provided.

Client's Business Needs: {{{businessNeeds}}}
Client's Business Goals: {{{businessGoals}}}
{{#if budgetRange}}
Client's Budget Range: {{{budgetRange}}}
{{/if}}
{{#if industry}}
Client's Industry: {{{industry}}}
{{/if}}

Provide your response in JSON format according to the output schema.
`,
});

const aiServiceArchitectRecommendationFlow = ai.defineFlow(
  {
    name: 'aiServiceArchitectRecommendationFlow',
    inputSchema: AiServiceArchitectRecommendationInputSchema,
    outputSchema: AiServiceArchitectRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get recommendation output.');
    }
    return output;
  }
);
