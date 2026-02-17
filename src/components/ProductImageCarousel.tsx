'use client';

import * as React from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

type ProductImage = {
  id: string;
  url: string;
  alt: string;
};

interface ProductImageCarouselProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageCarousel({ images, productName }: ProductImageCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div>
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {images.map((image) => (
            <CarouselItem key={image.id}>
              <Card className="overflow-hidden">
                <CardContent className="p-0 flex aspect-square items-center justify-center">
                  <Image
                    src={image.url}
                    alt={`${productName} - ${image.alt}`}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover"
                    priority
                    data-ai-hint={image.alt}
                  />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4" />
        <CarouselNext className="absolute right-4" />
      </Carousel>
      <div className="grid grid-cols-5 gap-2 mt-4">
        {images.map((image, index) => (
          <button key={`thumb-${image.id}`} onClick={() => api?.scrollTo(index)}>
            <div
              className={cn(
                'aspect-square overflow-hidden rounded-md ring-2 ring-transparent transition-all',
                index === current ? 'ring-primary' : 'hover:ring-primary/50'
              )}
            >
              <Image
                src={image.url}
                alt={`Thumbnail of ${productName} - ${image.alt}`}
                width={100}
                height={100}
                className="w-full h-full object-cover"
                data-ai-hint={image.alt}
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
