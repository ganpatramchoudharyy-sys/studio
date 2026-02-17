import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Logo from '@/components/Logo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

export default function AdminLoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
           <Logo className="h-8 w-auto mx-auto mb-4" />
          <CardTitle>Admin Panel</CardTitle>
          <CardDescription>Sign in to manage eBazaar</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="admin@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit" className="w-full" asChild>
            <Link href="/admin/dashboard">Sign In</Link>
          </Button>
        </CardContent>
         <CardFooter>
            <p className="text-center text-sm text-muted-foreground w-full">
                <Link href="/" className="underline hover:text-primary">
                Back to Shop
                </Link>
            </p>
        </CardFooter>
      </Card>
    </div>
  );
}
