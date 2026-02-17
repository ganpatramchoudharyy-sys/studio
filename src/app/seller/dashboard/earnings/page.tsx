import { payments } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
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

export default function SellerEarningsPage() {
  // Mocking payments for a specific reseller
  const sellerPayments = payments.filter(p => p.resellerName === "Fashion Forward");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Earnings</CardTitle>
        <CardDescription>View your commission status for orders you've facilitated.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Commission</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sellerPayments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-medium">{payment.orderId}</TableCell>
                <TableCell>
                  <Badge 
                     variant={
                      payment.status === "Paid" ? "default" :
                      payment.status === "Pending" ? "secondary" : "destructive"
                    }
                  >
                    {payment.status}
                  </Badge>
                </TableCell>
                <TableCell>{payment.date}</TableCell>
                <TableCell className="text-right">${payment.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
