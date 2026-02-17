'use server';
/**
 * @fileOverview This file provides an AI-powered product recommendation system.
 *
 * - recommendProductsToCustomer - A function that provides personalized product recommendations.
 * - CustomerProductRecommendationsInput - The input type for the recommendProductsToCustomer function.
 * - CustomerProductRecommendationsOutput - The return type for the recommendProductsToCustomer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const CustomerProductRecommendationsInputSchema = z.object({
  browsingHistory: z.array(z.string()).describe('A list of product names or IDs that the customer has recently viewed.'),
  pastPurchases: z.array(z.string()).describe('A list of product names or IDs that the customer has previously purchased.'),
});
export type CustomerProductRecommendationsInput = z.infer<typeof CustomerProductRecommendationsInputSchema>;

// Output Schema
const RecommendedProductSchema = z.object({
  id: z.string().describe('The unique identifier of the recommended product (e.g., SKU, product_code).'),
  name: z.string().describe('The name of the recommended product.'),
  reason: z.string().describe('A short, compelling explanation of why this product is recommended based on the customer\'s history.'),
});

const CustomerProductRecommendationsOutputSchema = z.object({
  recommendedProducts: z.array(RecommendedProductSchema).describe('A list of personalized product recommendations for the customer.'),
});
export type CustomerProductRecommendationsOutput = z.infer<typeof CustomerProductRecommendationsOutputSchema>;

// Prompt Definition
const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: CustomerProductRecommendationsInputSchema},
  output: {schema: CustomerProductRecommendationsOutputSchema},
  prompt: `You are an expert e-commerce product recommendation engine for an online marketplace. Your goal is to provide personalized product recommendations based on a customer's past interactions.

Given the customer's browsing history and past purchases, suggest new products that they might be interested in. For each recommendation, provide the product's unique identifier (id), its name, and a concise reason for the recommendation.

Focus on recommending products that are relevant and appealing to the customer based on the provided data. Avoid recommending products already in their past purchases or browsing history, if possible, unless it's a related item (e.g., an accessory).

Browsing History:
{{#if browsingHistory.length}}
  {{#each browsingHistory}}
    - {{{this}}}
  {{/each}}
{{else}}
  No recent browsing history available.
{{/if}}

Past Purchases:
{{#if pastPurchases.length}}
  {{#each pastPurchases}}
    - {{{this}}}
  {{/each}}
{{else}}
  No past purchases available.
{{/if}}

Please provide a maximum of 5 distinct and highly relevant product recommendations. Ensure the output is a JSON object with a 'recommendedProducts' array, and each item in the array strictly adheres to the 'RecommendedProductSchema' structure: an 'id' (string), 'name' (string), and 'reason' (string).`,
});

// Flow Definition
const customerProductRecommendationsFlow = ai.defineFlow(
  {
    name: 'customerProductRecommendationsFlow',
    inputSchema: CustomerProductRecommendationsInputSchema,
    outputSchema: CustomerProductRecommendationsOutputSchema,
  },
  async (input) => {
    const {output} = await productRecommendationPrompt(input);
    if (!output) {
      throw new Error('Failed to get product recommendations.');
    }
    return output;
  }
);

// Wrapper Function
export async function recommendProductsToCustomer(
  input: CustomerProductRecommendationsInput
): Promise<CustomerProductRecommendationsOutput> {
  return customerProductRecommendationsFlow(input);
}
