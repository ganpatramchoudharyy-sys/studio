import { Suspense } from 'react';
import ProductsGrid from './ProductsGrid';

export default function ProductsPage() {
  return (
    <div className="container py-8">
      <Suspense fallback={<div>Loading...</div>}>
        <ProductsGrid />
      </Suspense>
    </div>
  );
}
