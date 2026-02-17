'use client';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminSettingsPage() {
  return (
    <div className="grid gap-6">
       <Card>
        <CardHeader>
          <CardTitle>Commission Settings</CardTitle>
          <CardDescription>
            Set the commission rates for different platform activities.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="sales-commission">Standard Sales Commission (%)</Label>
            <Input id="sales-commission" type="number" defaultValue="15" />
            <p className="text-sm text-muted-foreground mt-1">The percentage you earn from each sale made by a seller.</p>
          </div>
          <div>
            <Label htmlFor="ad-commission">Advertising Service Fee (%)</Label>
            <Input id="ad-commission" type="number" defaultValue="10" />
            <p className="text-sm text-muted-foreground mt-1">The percentage of a seller's ad budget you take as a service fee.</p>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button>Save Settings</Button>
      </div>
    </div>
  );
}
