import Image from 'next/image';
import Link from 'next/link';
import { brands } from '@/lib/data';
import { Card } from '@/components/ui/card';

export function ShopByBrand() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Shop by Brand</h2>
          <p className="text-muted-foreground mt-2">
            Discover products from your favorite brands.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <Link href={`/products?brand=${brand.id}`} key={brand.id} className="group block">
              <Card className="overflow-hidden relative h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center p-4 aspect-[2/1]">
                <Image
                  src={brand.image.url}
                  alt={brand.image.alt}
                  width={120}
                  height={60}
                  className="object-contain"
                  data-ai-hint={brand.image.alt}
                />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
