'use server';
/**
 * @fileOverview A Genkit flow to generate a compelling product description for sellers.
 *
 * - sellerGenerateProductDescription - A function that handles the product description generation process.
 * - SellerGenerateProductDescriptionInput - The input type for the sellerGenerateProductDescription function.
 * - SellerGenerateProductDescriptionOutput - The return type for the sellerGenerateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SellerGenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  category: z.string().describe('The category of the product (e.g., "Electronics", "Apparel").'),
  features: z.array(z.string()).describe('A list of key features or selling points of the product.'),
});
export type SellerGenerateProductDescriptionInput = z.infer<typeof SellerGenerateProductDescriptionInputSchema>;

const SellerGenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('A compelling and detailed product description.'),
});
export type SellerGenerateProductDescriptionOutput = z.infer<typeof SellerGenerateProductDescriptionOutputSchema>;

export async function sellerGenerateProductDescription(input: SellerGenerateProductDescriptionInput): Promise<SellerGenerateProductDescriptionOutput> {
  return sellerGenerateProductDescriptionFlow(input);
}

const generateProductDescriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: SellerGenerateProductDescriptionInputSchema},
  output: {schema: SellerGenerateProductDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter for an e-commerce platform. Your task is to create a compelling and attractive product description based on the provided product details.

Product Name: {{{productName}}}
Category: {{{category}}}

Key Features:
{{#each features}}
- {{{this}}}
{{/each}}

Generate a detailed and engaging product description that highlights the benefits of the features and encourages potential buyers. The description should be at least 150 words and include a strong call to action if appropriate.`,
});

const sellerGenerateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'sellerGenerateProductDescriptionFlow',
    inputSchema: SellerGenerateProductDescriptionInputSchema,
    outputSchema: SellerGenerateProductDescriptionOutputSchema,
  },
  async (input) => {
    const {output} = await generateProductDescriptionPrompt(input);
    return output!;
  }
);
