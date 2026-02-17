'use server';
/**
 * @fileOverview This file provides an AI-powered visual product search system.
 *
 * - visualProductSearch - A function that provides product recommendations based on an image.
 * - VisualProductSearchInput - The input type for the visualProductSearch function.
 * - VisualProductSearchOutput - The return type for the visualProductSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const VisualProductSearchInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a product or scene, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VisualProductSearchInput = z.infer<typeof VisualProductSearchInputSchema>;

// Output Schema
const RecommendedProductSchema = z.object({
  id: z.string().describe('A plausible but fake unique identifier for the recommended product (e.g., SKU, product_code).'),
  name: z.string().describe('The name of the recommended product.'),
  reason: z.string().describe('A short, compelling explanation of why this product is recommended based on the provided image.'),
});

const VisualProductSearchOutputSchema = z.object({
  recommendedProducts: z.array(RecommendedProductSchema).describe('A list of personalized product recommendations based on the image.'),
});
export type VisualProductSearchOutput = z.infer<typeof VisualProductSearchOutputSchema>;

// Prompt Definition
const visualSearchPrompt = ai.definePrompt({
  name: 'visualProductSearchPrompt',
  input: {schema: VisualProductSearchInputSchema},
  output: {schema: VisualProductSearchOutputSchema},
  prompt: `You are an expert visual search engine for an online marketplace called eBazaar. Your goal is to provide relevant product recommendations based on an image provided by a customer.

Analyze the provided image and identify key objects, styles, or products. Based on your analysis, suggest new products that the customer might be interested in purchasing from eBazaar. For each recommendation, provide a plausible (but not necessarily real) product 'id', a descriptive 'name', and a concise 'reason' for the recommendation.

The image is:
{{media url=imageDataUri}}

Please provide a maximum of 4 distinct and highly relevant product recommendations. Ensure the output is a JSON object with a 'recommendedProducts' array, and each item in the array strictly adheres to the 'RecommendedProductSchema' structure.`,
});

// Flow Definition
const visualProductSearchFlow = ai.defineFlow(
  {
    name: 'visualProductSearchFlow',
    inputSchema: VisualProductSearchInputSchema,
    outputSchema: VisualProductSearchOutputSchema,
  },
  async (input) => {
    const {output} = await visualSearchPrompt(input);
    if (!output) {
      throw new Error('Failed to get product recommendations from image.');
    }
    return output;
  }
);

// Wrapper Function
export async function visualProductSearch(
  input: VisualProductSearchInput
): Promise<VisualProductSearchOutput> {
  return visualProductSearchFlow(input);
}
