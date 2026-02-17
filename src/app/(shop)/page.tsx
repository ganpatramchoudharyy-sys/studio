import { Hero } from '@/components/home/Hero';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { RecommendedForYou } from '@/components/home/RecommendedForYou';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <RecommendedForYou />
      <CategoryGrid />
    </>
  );
}
