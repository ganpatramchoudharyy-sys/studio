'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { ArrowLeft, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories } from '@/lib/data';
import { sellerGenerateProductDescription } from '@/ai/flows/seller-generate-product-description-flow';
import { useToast } from '@/hooks/use-toast';

export default function NewProductPage() {
  const [description, setDescription] = useState('');
  const [productName, setProductName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [features, setFeatures] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerateDescription = () => {
    if (!productName || !category || !features) {
      toast({
        title: 'Missing Information',
        description: 'Please provide product name, category, and features to generate a description.',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await sellerGenerateProductDescription({
          productName,
          category,
          features: features.split(',').map(f => f.trim()),
        });
        setDescription(result.description);
        toast({
          title: 'Description Generated!',
          description: 'The AI has created a new product description.',
        });
      } catch (error) {
        console.error('Failed to generate description:', error);
        toast({
          title: 'Error',
          description: 'Could not generate a description at this time.',
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" className="h-7 w-7" asChild>
          <Link href="/seller/dashboard/products">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
          Add New Product
        </h1>
        <div className="hidden items-center gap-2 md:ml-auto md:flex">
          <Button variant="outline" size="sm">Discard</Button>
          <Button size="sm">Save Product</Button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="product-name">Product Name</Label>
                <Input id="product-name" value={productName} onChange={(e) => setProductName(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="brand">Brand</Label>
                <Input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select onValueChange={setCategory} value={category}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="features">Key Features (comma-separated)</Label>
                <Input id="features" placeholder="e.g., Noise-cancelling, Long battery life, Bluetooth 5.0" value={features} onChange={(e) => setFeatures(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <div className="relative">
                  <Textarea id="description" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} />
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute bottom-2 right-2"
                    onClick={handleGenerateDescription}
                    disabled={isPending}
                  >
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isPending ? 'Generating...' : 'Generate with AI'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Images</CardTitle>
              <CardDescription>Upload multiple images for your product.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="w-full h-40 border-2 border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
                <p>Image uploader coming soon</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Pricing & Stock</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="price">Price ($)</Label>
                <Input id="price" type="number" />
              </div>
              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input id="stock" type="number" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
