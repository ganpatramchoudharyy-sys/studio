"use client";

import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Logo from '@/components/Logo';
import { useCart } from '@/context/CartContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState, useEffect } from 'react';
import { ImageSearchDialog } from './ImageSearchDialog';
import { categories } from '@/lib/data';
import { Separator } from './ui/separator';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/seller/dashboard', label: 'Sell on eBazaar' },
];

export function Header() {
  const { cartCount } = useCart();
  const [imageSearchOpen, setImageSearchOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        
        {/* Desktop Header */}
        <div className="container hidden h-16 items-center md:grid md:grid-cols-3">
           <div className="flex items-center justify-start">
              <nav className="flex items-center space-x-6 text-sm font-medium">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

          <div className="flex items-center justify-center">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-6 w-auto" />
            </Link>
          </div>

          <div className="flex items-center justify-end space-x-2">
            <div className="md:w-auto md:flex-none">
              <form>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Search products..." className="pl-8 sm:w-40 md:w-64 pr-10" />
                  <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8" onClick={() => setImageSearchOpen(true)}>
                    <Camera className="h-4 w-4 text-muted-foreground" />
                    <span className="sr-only">Search by image</span>
                  </Button>
                </div>
              </form>
            </div>
            <Button asChild variant="ghost" size="icon">
              <Link href="/login">
                <User />
                <span className="sr-only">Login</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="relative">
              <Link href="/cart">
                <ShoppingCart />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">Shopping Cart</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden">
          <div className="container relative grid h-14 grid-cols-[1fr_auto_1fr] items-center px-4">
              <div className="flex items-center justify-start">
                {isClient ? (
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon" className="-ml-2">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-3/4 max-w-sm p-0">
                      <SheetHeader className="p-4 border-b bg-primary text-primary-foreground">
                        <SheetTitle>
                          <Link href="/login" className="flex items-center gap-3">
                            <div className="bg-background text-primary rounded-full h-10 w-10 flex items-center justify-center">
                              <User className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="font-bold text-lg">Hello, Sign In</p>
                            </div>
                          </Link>
                        </SheetTitle>
                      </SheetHeader>
                      <nav className="flex flex-col p-4 space-y-2 overflow-y-auto">
                        <div>
                          <h3 className="font-semibold mb-2 text-base p-2">Shop by Category</h3>
                          <div className="flex flex-col space-y-1">
                            {categories.map(category => (
                              <Link
                                key={category.id}
                                href={`/products?category=${category.id}`}
                                className="p-2 rounded-md text-muted-foreground transition-colors hover:text-primary hover:bg-secondary"
                              >
                                {category.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                        <Separator />
                        <div>
                          <h3 className="font-semibold mb-2 text-base p-2">Help & Settings</h3>
                          <div className="flex flex-col space-y-1">
                            <Link href="/login" className="p-2 rounded-md text-muted-foreground transition-colors hover:text-primary hover:bg-secondary">Your Account</Link>
                            <Link href="/seller/dashboard" className="p-2 rounded-md text-muted-foreground transition-colors hover:text-primary hover:bg-secondary">Sell on eBazaar</Link>
                            <Link href="/" className="p-2 rounded-md text-muted-foreground transition-colors hover:text-primary hover:bg-secondary">Sign Out</Link>
                          </div>
                        </div>
                      </nav>
                    </SheetContent>
                  </Sheet>
                ) : (
                  <div className="h-10 w-10 -ml-2" />
                )}
              </div>

              <div className="flex items-center justify-center">
                <Link href="/" className="flex items-center justify-center">
                  <Logo className="h-6 w-auto" />
                </Link>
              </div>
              
              <div className="flex items-center justify-end">
                <Button asChild variant="ghost" size="icon" className="relative">
                  <Link href="/cart">
                    <ShoppingCart className="h-6 w-6" />
                    {cartCount > 0 && (
                      <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                        {cartCount}
                      </span>
                    )}
                    <span className="sr-only">Cart</span>
                  </Link>
                </Button>
              </div>
          </div>
          <div className="container pb-3 px-4">
            <form className="w-full">
              <div className="relative flex items-center">
                <Input type="search" placeholder="Search eBazaar" className="h-11 w-full rounded-md border-2 border-muted-foreground/50 bg-background pl-4 pr-24" />
                <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center">
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9" onClick={() => setImageSearchOpen(true)}>
                    <Camera className="h-5 w-5 text-muted-foreground" />
                    <span className="sr-only">Search by image</span>
                  </Button>
                  <Button type="submit" variant="ghost" size="icon" className="h-9 w-9 bg-accent rounded-md text-accent-foreground hover:bg-accent/90">
                    <Search className="h-5 w-5" />
                    <span className="sr-only">Search</span>
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </header>
      <ImageSearchDialog open={imageSearchOpen} onOpenChange={setImageSearchOpen} />
    </>
  );
}
