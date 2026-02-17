import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-image');

  return (
    <section className="relative w-full h-[60vh] min-h-[400px] bg-background">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
      <div className="relative h-full flex items-end pb-16">
        <div className="container text-center">
          <div className="bg-white/80 dark:bg-black/60 backdrop-blur-sm p-8 rounded-lg inline-block max-w-2xl mx-auto shadow-xl">
             <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold tracking-tight text-primary">
              Discover Your Next Find
            </h1>
            <p className="mt-4 text-lg text-foreground/80 max-w-xl mx-auto">
              eBazaar is your premier online marketplace for everything you need, from cutting-edge electronics to unique handcrafted goods.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/products">Shop Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
