'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { StarRating } from '@/components/StarRating';
import { ProductImageCarousel } from '@/components/ProductImageCarousel';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';
import { Heart, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.variants?.color?.[0]);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.variants?.size?.[0]);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, { color: selectedColor, size: selectedSize });
  };
  
  const handleBuyNow = () => {
    addToCart(product, quantity, { color: selectedColor, size: selectedSize });
    router.push('/checkout');
  };

  const handleShare = () => {
    const url = window.location.href;
    // In a real app, you might add a reseller ref ID, e.g. `${url}?ref=reseller123`
    navigator.clipboard.writeText(url).then(() => {
        toast({
            title: "Link Copied!",
            description: "Product link copied to your clipboard.",
        });
    }).catch(err => {
        console.error('Failed to copy: ', err);
        toast({
            title: "Error",
            description: "Could not copy link.",
            variant: "destructive"
        });
    });
  };

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        <div>
          <ProductImageCarousel images={product.images} productName={product.name} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating} />
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>
          <p className="text-3xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          
          {product.bulletPoints && product.bulletPoints.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">About this item</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {product.bulletPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          <Separator className="my-6" />

          {product.variants?.color && (
            <div className="mb-4">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Color: {selectedColor}</h3>
              <div className="flex gap-2">
                {product.variants.color.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "h-8 w-8 rounded-full border-2 transition",
                      selectedColor === color ? 'border-primary' : 'border-border'
                    )}
                    style={{ backgroundColor: color.toLowerCase() }}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            </div>
          )}

          {product.variants?.size && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Size: {selectedSize}</h3>
              <div className="flex gap-2 flex-wrap">
                {product.variants.size.map(size => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'default' : 'outline'}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-4 mt-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Button size="lg" variant="outline" onClick={handleAddToCart}>
                    Add to Cart
                  </Button>
                  <Button size="lg" onClick={handleBuyNow}>
                    Buy Now
                  </Button>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setQuantity(q => q + 1)}>+</Button>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" aria-label="Add to wishlist">
                        <Heart />
                    </Button>
                    <Button variant="outline" size="icon" aria-label="Share product" onClick={handleShare}>
                        <Share2 />
                    </Button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
