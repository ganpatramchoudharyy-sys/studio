import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { StarRating } from './StarRating';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card className={cn("overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1", className)}>
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block">
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            width={400}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={product.images[0].alt}
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
        <CardTitle className="text-lg leading-tight mb-2 h-14">
          <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.name}
          </Link>
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <StarRating rating={product.rating} />
          <span>({product.reviewCount})</span>
        </div>
        <p className="text-2xl font-bold text-primary flex-grow items-end flex">
          ${product.price.toFixed(2)}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
