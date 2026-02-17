'use client';

import * as React from 'react';
import Image from 'next/image';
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
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isZooming, setIsZooming] = React.useState(false);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

  if (!images || images.length === 0) {
    return (
        <div className="aspect-square w-full bg-muted rounded-md flex items-center justify-center">
            <p className="text-muted-foreground">No image</p>
        </div>
    );
  }

  const activeImage = images[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePosition({ x, y });
  };
  
  const zoomFactor = 2.5;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4">
      {/* Thumbnails */}
      <div className="md:order-1 flex flex-row gap-2 overflow-x-auto md:flex-col md:gap-2 pb-2 md:pb-0">
        {images.map((image, index) => (
          <button
            key={`thumb-${image.id}`}
            onClick={() => setActiveIndex(index)}
            onMouseEnter={() => setActiveIndex(index)}
            className={cn(
              'aspect-square w-16 h-16 shrink-0 overflow-hidden rounded-md border-2 transition-all cursor-pointer',
              index === activeIndex ? 'border-primary' : 'border-border hover:border-primary/50'
            )}
          >
            <Image
              src={image.url}
              alt={`Thumbnail of ${productName} - ${image.alt}`}
              width={80}
              height={80}
              className="w-full h-full object-cover"
              data-ai-hint={image.alt}
            />
          </button>
        ))}
      </div>
      
      {/* Main Image and Zoom Pane Container */}
      <div className="relative md:order-2">
        <div
          className="relative w-full aspect-square cursor-crosshair rounded-md overflow-hidden"
          onMouseEnter={() => setIsZooming(true)}
          onMouseLeave={() => setIsZooming(false)}
          onMouseMove={handleMouseMove}
        >
          <Image
            src={activeImage.url}
            alt={`${productName} - ${activeImage.alt}`}
            width={600}
            height={600}
            className="w-full h-full object-contain"
            priority={true}
            data-ai-hint={activeImage.alt}
          />
        </div>
        
        {/* Zoom Pane */}
        <div className={cn(
            "hidden lg:block absolute left-[102%] top-0 w-full h-full pointer-events-none rounded-md border bg-white shadow-lg z-10",
            isZooming ? 'opacity-100' : 'opacity-0',
            'transition-opacity duration-200'
        )}>
           <div
             className="w-full h-full bg-no-repeat"
             style={{
                backgroundImage: `url(${activeImage.url})`,
                backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
                backgroundSize: `${zoomFactor * 100}%`,
             }}
           />
        </div>
      </div>
    </div>
  );
}
