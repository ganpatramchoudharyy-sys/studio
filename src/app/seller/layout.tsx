import { SellerSidebar } from "@/components/seller/SellerSidebar";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <SellerSidebar />
      <main className="flex-1 p-8 bg-secondary/50">
        {children}
      </main>
    </div>
  );
}
