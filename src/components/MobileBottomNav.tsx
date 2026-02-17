'use client';

import Link from 'next/link';
import { Home, User, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';


const bottomNavLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/login', label: 'Account', icon: User },
]

export function MobileBottomNav() {
  const { cartCount } = useCart();
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background border-t shadow-[0_-1px_3px_rgba(0,0,0,0.1)] z-40 grid grid-cols-3 items-center text-xs">
      {bottomNavLinks.map(link => {
        const isActive = (link.href === '/' && pathname === '/') || (link.href !== '/' && pathname.startsWith(link.href));
        return (
          <Link key={link.href} href={link.href} className={cn("flex flex-col items-center justify-center gap-1 h-full", isActive ? "text-primary" : "text-muted-foreground hover:text-primary")}>
            <link.icon className="h-6 w-6" />
            <span>{link.label}</span>
          </Link>
        )
      })}

      <Link href="/cart" className={cn("flex flex-col items-center justify-center gap-1 h-full relative", pathname === '/cart' ? "text-primary" : "text-muted-foreground hover:text-primary")}>
        <ShoppingCart className="h-6 w-6" />
        <span>Cart</span>
        {cartCount > 0 && (
          <span className="absolute top-1 right-1/2 translate-x-4 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}
