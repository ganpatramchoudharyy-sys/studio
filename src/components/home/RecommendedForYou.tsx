'use client';

import { useEffect, useState, useTransition } from 'react';
import { recommendProductsToCustomer, type CustomerProductRecommendationsOutput } from '@/ai/flows/customer-product-recommendations';
import { ProductCard } from '../ProductCard';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

export function RecommendedForYou() {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      // Mock user data for demonstration
      const mockUserData = {
        browsingHistory: ['Wireless Over-Ear Headphones'],
        pastPurchases: ['Chronos Smartwatch'],
      };

      try {
        const result: CustomerProductRecommendationsOutput = await recommendProductsToCustomer(mockUserData);
        const recommendedIds = result.recommendedProducts.map(p => p.id);
        
        // In a real app, you would fetch these products from your database.
        // Here, we simulate by filtering our mock product data.
        // We also add a fallback to show some products even if the AI doesn't match perfectly.
        let recommendedProducts = products.filter(p => recommendedIds.includes(p.id) || p.name === result.recommendedProducts.find(rec => rec.id === p.id)?.name);

        if (recommendedProducts.length < 4) {
          const fallbackProducts = products.filter(p => !recommendedProducts.some(rp => rp.id === p.id)).slice(0, 4 - recommendedProducts.length);
          recommendedProducts.push(...fallbackProducts);
        }
        
        setRecommendations(recommendedProducts.slice(0, 4));

      } catch (error) {
        console.error('Failed to get recommendations:', error);
        // Fallback to showing some generic products on error
        setRecommendations(products.slice(4, 8));
      }
    });
  }, []);

  return (
    <section className="py-16 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Recommended For You</h2>
          <p className="text-muted-foreground mt-2">
            AI-powered suggestions based on your activity.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isPending || recommendations.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <Skeleton className="h-48 w-full" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ))
            : recommendations.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </div>
    </section>
  );
}
