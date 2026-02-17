import Link from 'next/link';
import Logo from './Logo';
import { Facebook, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/50 hidden md:block">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4">Get to Know Us</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">About eBazaar</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Press Releases</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Make Money with Us</h3>
            <ul className="space-y-2">
              <li><Link href="/seller/dashboard" className="text-sm text-muted-foreground hover:text-primary">Sell on eBazaar</Link></li>
              <li><Link href="/seller/dashboard" className="text-sm text-muted-foreground hover:text-primary">Become a Reseller</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Advertise Your Products</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Let Us Help You</h3>
            <ul className="space-y-2">
              <li><Link href="/login" className="text-sm text-muted-foreground hover:text-primary">Your Account</Link></li>
              <li><Link href="/login" className="text-sm text-muted-foreground hover:text-primary">Your Orders</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Shipping & Policies</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Returns</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Help</Link></li>
            </ul>
          </div>
          <div>
             <h3 className="font-semibold mb-4">Connect with Us</h3>
             <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram /></Link>
             </div>
          </div>
        </div>
        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <Logo className="h-6 w-auto" />
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left">
                &copy; {currentYear} eBazaar, Inc. All rights reserved.
            </p>
            <nav className="flex gap-4">
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                Terms of Service
                </Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
                Privacy Policy
                </Link>
            </nav>
        </div>
      </div>
    </footer>
  );
}
