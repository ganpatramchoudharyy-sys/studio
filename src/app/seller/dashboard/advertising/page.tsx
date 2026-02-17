import Link from "next/link";
import { adCampaigns, products } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, TrendingUp } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";

export default function SellerAdvertisingPage() {
  // Mocking seller's campaigns
  const sellerCampaigns = adCampaigns.filter(c => c.sellerId === 'seller-2' || c.sellerId === 'seller-1');

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Your Ad Campaigns</CardTitle>
          <CardDescription>Manage and track the performance of your product ads.</CardDescription>
        </div>
        <Button asChild>
          <Link href="/seller/dashboard/advertising/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Campaign
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Clicks</TableHead>
              <TableHead>Impressions</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sellerCampaigns.map((campaign) => {
              const product = products.find(p => p.id === campaign.productId);
              return (
              <TableRow key={campaign.id}>
                <TableCell className="font-medium flex items-center gap-3">
                  {product && <Image src={product.images[0].url} alt={product.name} width={40} height={40} className="rounded-md object-cover" />}
                  <span>{campaign.productName}</span>
                </TableCell>
                <TableCell>
                  <Badge variant={campaign.status === "Active" ? "default" : "secondary"}>
                    {campaign.status}
                  </Badge>
                </TableCell>
                <TableCell>${campaign.budget.toFixed(2)}</TableCell>
                <TableCell>{campaign.clicks}</TableCell>
                <TableCell>{campaign.impressions.toLocaleString()}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Performance</DropdownMenuItem>
                      <DropdownMenuItem>Pause Campaign</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">End Campaign</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
