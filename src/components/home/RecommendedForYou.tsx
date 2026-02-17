'use client';

import { ProductCard } from '../ProductCard';
import { products } from '@/lib/data';

export function RecommendedForYou() {
  // Using a static list of recommended products to avoid hitting API rate limits on every page load.
  const recommendations = products.slice(4, 8);

  return (
    <section className="py-16 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Recommended For You</h2>
          <p className="text-muted-foreground mt-2">
            Handpicked suggestions based on your activity.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
