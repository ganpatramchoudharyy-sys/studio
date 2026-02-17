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
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from 'react';
import { ImageSearchDialog } from './ImageSearchDialog';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/seller/dashboard', label: 'Sell on eBazaar' },
];

export function Header() {
  const { cartCount } = useCart();
  const [imageSearchOpen, setImageSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 hidden md:flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Logo className="h-6 w-auto" />
            </Link>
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

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <Link href="/" className="mb-8">
                  <Logo className="h-6 w-auto" />
                </Link>
                <nav className="flex flex-col space-y-4">
                  {navLinks.map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          <div className="md:hidden flex-1 flex justify-center">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-6 w-auto" />
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-end space-x-2">
            <div className="hidden sm:block w-full flex-1 md:w-auto md:flex-none">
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
             <Button asChild variant="ghost" size="icon" className="sm:hidden">
              <button onClick={() => setImageSearchOpen(true)}>
                <Camera />
                <span className="sr-only">Search by image</span>
              </button>
            </Button>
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
      </header>
      <ImageSearchDialog open={imageSearchOpen} onOpenChange={setImageSearchOpen} />
    </>
  );
}
