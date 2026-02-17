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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from '@/lib/utils';
import { ZoomIn } from 'lucide-react';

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
  const [mainApi, setMainApi] = React.useState<CarouselApi>();
  const [zoomApi, setZoomApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [isZoomDialogOpen, setIsZoomDialogOpen] = React.useState(false);
  const [zoomedImageIndex, setZoomedImageIndex] = React.useState(0);

  React.useEffect(() => {
    if (!mainApi) {
      return;
    }

    setCurrent(mainApi.selectedScrollSnap());

    mainApi.on('select', () => {
      setCurrent(mainApi.selectedScrollSnap());
    });
  }, [mainApi]);
  
  React.useEffect(() => {
    if (isZoomDialogOpen && zoomApi) {
        zoomApi.scrollTo(zoomedImageIndex, true);
    }
  }, [isZoomDialogOpen, zoomApi, zoomedImageIndex]);

  const openZoomDialog = (index: number) => {
    setZoomedImageIndex(index);
    setIsZoomDialogOpen(true);
  };

  return (
    <div>
      <Carousel setApi={setMainApi} className="w-full">
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={image.id}>
              <Card className="overflow-hidden">
                <CardContent className="p-0 flex aspect-square items-center justify-center relative group" onClick={() => openZoomDialog(index)}>
                  <Image
                    src={image.url}
                    alt={`${productName} - ${image.alt}`}
                    width={600}
                    height={600}
                    className="w-full h-full object-cover cursor-zoom-in"
                    priority={index === 0}
                    data-ai-hint={image.alt}
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="h-12 w-12 text-white" />
                  </div>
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
          <button key={`thumb-${image.id}`} onClick={() => mainApi?.scrollTo(index)}>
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

      <Dialog open={isZoomDialogOpen} onOpenChange={setIsZoomDialogOpen}>
        <DialogContent className="max-w-5xl w-[90vw] h-[90vh] p-2 border-0 bg-transparent shadow-none">
            <DialogTitle className="sr-only">{`Zoomed view of ${productName}`}</DialogTitle>
            <DialogDescription className="sr-only">{`Image ${zoomedImageIndex + 1} of ${images.length}`}</DialogDescription>
            <Carousel setApi={setZoomApi} opts={{ startIndex: zoomedImageIndex, loop: true }} className="w-full h-full">
                <CarouselContent className="h-full">
                    {images.map((image) => (
                        <CarouselItem key={`zoom-${image.id}`} className="h-full flex items-center justify-center">
                           <Image
                                src={image.url}
                                alt={`${productName} - ${image.alt}`}
                                width={1200}
                                height={1200}
                                className="w-auto h-auto max-w-full max-h-full object-contain"
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-4 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
                <CarouselNext className="absolute right-4 text-white bg-black/50 hover:bg-black/80 hover:text-white" />
            </Carousel>
        </DialogContent>
      </Dialog>
    </div>
  );
}
