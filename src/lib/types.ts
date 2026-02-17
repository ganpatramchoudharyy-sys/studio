export type Product = {
  id: string;
  name: string;
  description: string;
  bulletPoints?: string[];
  images: { id: string; url: string; alt: string }[];
  price: number;
  category: string;
  brand: string;
  variants?: {
    size?: string[];
    color?: string[];
  };
  rating: number;
  reviewCount: number;
};

export type Category = {
  id: string;
  name: string;
  image: {
    id: string;
    url: string;
    alt: string;
  };
};

export type Brand = {
  id: string;
  name: string;
  image: {
    id: string;
    url: string;
    alt: string;
  };
};

export type CartItem = Product & {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
};

export type Order = {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
};

export type Seller = {
  id: string;
  name: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  storeName: string;
  registrationDate: string;
};

export type Payment = {
  id: string;
  resellerName: string;
  orderId: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Failed';
  date: string;
};

export type AdCampaign = {
  id: string;
  productId: string;
  productName: string;
  sellerId: string;
  status: 'Active' | 'Paused' | 'Ended';
  budget: number;
  startDate: string;
  endDate: string;
  clicks: number;
  impressions: number;
};
