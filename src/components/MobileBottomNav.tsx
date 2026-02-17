'use client';

import Link from 'next/link';
import { Home, User, ShoppingCart, Menu as MenuIcon } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Logo from './Logo';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const mainNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/seller/dashboard', label: 'Sell on eBazaar' },
];

const bottomNavLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/login', label: 'Account', icon: User },
]

export function MobileBottomNav() {
  const { cartCount } = useCart();
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t shadow-[0_-1px_3px_rgba(0,0,0,0.1)] z-40 flex items-center justify-around text-xs">
      {bottomNavLinks.map(link => {
        const isActive = (link.href === '/' && pathname === '/') || (link.href !== '/' && pathname.startsWith(link.href));
        return (
          <Link key={link.href} href={link.href} className={cn("flex flex-col items-center justify-center gap-1 w-full h-full", isActive ? "text-primary" : "text-muted-foreground hover:text-primary")}>
            <link.icon className="h-6 w-6" />
            <span>{link.label}</span>
          </Link>
        )
      })}

      <Link href="/cart" className={cn("flex flex-col items-center justify-center gap-1 w-full h-full relative", pathname === '/cart' ? "text-primary" : "text-muted-foreground hover:text-primary")}>
        <ShoppingCart className="h-6 w-6" />
        <span>Cart</span>
        {cartCount > 0 && (
          <span className="absolute top-1 right-1/2 translate-x-4 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {cartCount}
          </span>
        )}
      </Link>

      <Sheet>
        <SheetTrigger asChild>
            <div className={cn("flex flex-col items-center justify-center gap-1 w-full h-full cursor-pointer", "text-muted-foreground hover:text-primary")}>
                <MenuIcon className="h-6 w-6" />
                <span>Menu</span>
            </div>
        </SheetTrigger>
        <SheetContent side="left" className="w-3/4 p-0">
          <SheetHeader className="p-6 border-b">
            <SheetTitle>
              <Link href="/">
                <Logo className="h-6 w-auto" />
              </Link>
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col space-y-4 p-6">
            {mainNavLinks.map(link => (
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
    </nav>
  );
}
