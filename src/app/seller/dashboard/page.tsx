import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Package, ShoppingCart, AlertCircle } from "lucide-react";
import { payments } from "@/lib/data";

export default function SellerDashboardPage() {
  const sellerPayments = payments.filter(p => p.resellerName === 'Fashion Forward');
  const totalCommission = sellerPayments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Seller Dashboard</h1>
      
      <Card className="mb-8 bg-yellow-100 border-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700/50">
        <CardHeader className="flex flex-row items-center gap-4">
            <AlertCircle className="h-8 w-8 text-yellow-600 dark:text-yellow-400"/>
            <div>
              <CardTitle className="text-yellow-800 dark:text-yellow-200">Profile Under Review</CardTitle>
              <p className="text-yellow-700 dark:text-yellow-300">Your profile is currently pending admin approval. You can add products, but they won't be live until you are approved.</p>
            </div>
        </CardHeader>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Commission</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCommission.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">+15.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">5 pending approval</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Needs to be shipped</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
