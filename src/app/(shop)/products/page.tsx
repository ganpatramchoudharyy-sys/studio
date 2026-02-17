'use client';

import { useSearchParams } from 'next/navigation';
import { products, categories, brands } from '@/lib/data';
import { ProductCard } from '@/components/ProductCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label";


export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const brandParam = searchParams.get('brand');

  // In a real app, filtering and sorting would happen on the server/API.
  let filteredProducts = products;
  if (categoryParam) {
    filteredProducts = filteredProducts.filter(p => p.category.toLowerCase() === categoryParam.toLowerCase());
  }
  if (brandParam) {
    const brand = brands.find(b => b.id === brandParam);
    if (brand) {
      filteredProducts = filteredProducts.filter(p => p.brand === brand.name);
    }
  }

  const pageTitle = categoryParam 
    ? categories.find(c => c.id === categoryParam)?.name || 'Products' 
    : brandParam
    ? brands.find(b => b.id === brandParam)?.name || 'Products'
    : 'All Products';
  
  const defaultAccordionValues = [];
  if (categoryParam) defaultAccordionValues.push('category');
  if (brandParam) defaultAccordionValues.push('brand');

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-20">
            <h2 className="text-2xl font-bold mb-4">Filters</h2>
            <Accordion type="multiple" defaultValue={defaultAccordionValues.length > 0 ? defaultAccordionValues : ['category']} className="w-full">
              <AccordionItem value="category">
                <AccordionTrigger>Category</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <div key={cat.id} className="flex items-center space-x-2">
                        <Checkbox id={cat.id} defaultChecked={cat.id === categoryParam} />
                        <Label htmlFor={cat.id}>{cat.name}</Label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="brand">
                <AccordionTrigger>Brand</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {brands.map(brand => (
                      <div key={brand.id} className="flex items-center space-x-2">
                        <Checkbox id={brand.id} defaultChecked={brand.id === brandParam} />
                        <Label htmlFor={brand.id}>{brand.name}</Label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="price">
                <AccordionTrigger>Price</AccordionTrigger>
                <AccordionContent>
                  <p>Price range slider coming soon.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="rating">
                <AccordionTrigger>Rating</AccordionTrigger>
                <AccordionContent>
                  <p>Rating filter coming soon.</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold tracking-tight">{pageTitle}</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Featured" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Avg. Customer Review</SelectItem>
                  <SelectItem value="newest">Newest Arrivals</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
