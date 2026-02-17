import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export function CategoryGrid() {
  return (
    <section className="py-16 bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Shop by Category</h2>
          <p className="text-muted-foreground mt-2">
            Find what you're looking for, faster.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link href={`/products?category=${category.id}`} key={category.id} className="group block">
              <Card className="overflow-hidden relative h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <Image
                  src={category.image.url}
                  alt={category.image.alt}
                  width={400}
                  height={300}
                  className="w-full h-40 object-cover"
                  data-ai-hint={category.image.alt}
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  <div className="flex items-center text-sm text-primary mt-2">
                    Shop Now
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
