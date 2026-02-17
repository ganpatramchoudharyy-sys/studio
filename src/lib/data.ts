import type { Product, Category, Order, Seller, Brand, Payment, AdCampaign } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  return {
    id,
    url: img?.imageUrl || 'https://picsum.photos/seed/error/600/600',
    alt: img?.description || 'Placeholder image',
  };
};

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    image: findImage('category-electronics'),
  },
  { id: 'apparel', name: 'Apparel', image: findImage('category-apparel') },
  { id: 'books', name: 'Books', image: findImage('category-books') },
  {
    id: 'home-goods',
    name: 'Home Goods',
    image: findImage('category-home-goods'),
  },
];

export const brands: Brand[] = [
  {
    id: 'sony',
    name: 'Sony',
    image: findImage('brand-sony'),
  },
  { id: 'nike', name: 'Nike', image: findImage('brand-nike') },
  {
    id: 'penguin-books',
    name: 'Penguin Books',
    image: findImage('brand-penguin'),
  },
  {
    id: 'ikea',
    name: 'IKEA',
    image: findImage('brand-ikea'),
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Over-Ear Headphones',
    description:
      'Experience immersive sound with these noise-cancelling wireless headphones. Long-lasting battery life and comfortable design for all-day wear.',
    images: [findImage('product-1-1'), findImage('product-1-2')],
    price: 199.99,
    category: 'Electronics',
    brand: 'Sony',
    variants: {
      color: ['Black', 'White', 'Blue'],
    },
    rating: 4.5,
    reviewCount: 120,
  },
  {
    id: '2',
    name: 'Classic Leather Jacket',
    description:
      'A timeless leather jacket made from 100% genuine leather. Perfect for any occasion, adding a touch of classic style to your wardrobe.',
    images: [findImage('product-2-1')],
    price: 249.5,
    category: 'Apparel',
    brand: 'Rust & Hide',
    variants: {
      size: ['S', 'M', 'L', 'XL'],
    },
    rating: 4.8,
    reviewCount: 88,
  },
  {
    id: '3',
    name: 'Vintage Film Camera',
    description:
      'Capture memories with this beautifully restored vintage film camera. A perfect blend of classic aesthetics and reliable mechanical function.',
    images: [findImage('product-3-1')],
    price: 320.0,
    category: 'Electronics',
    brand: 'RetroCam',
    rating: 4.9,
    reviewCount: 45,
  },
  {
    id: '4',
    name: 'Comfort-Stride Running Shoes',
    description:
      'Engineered for comfort and performance, these running shoes feature advanced cushioning and a breathable mesh upper to keep you going.',
    images: [findImage('product-4-1')],
    price: 135.0,
    category: 'Apparel',
    brand: 'Nike',
    variants: {
      size: ['8', '9', '10', '11', '12'],
      color: ['Red', 'Black', 'Grey'],
    },
    rating: 4.7,
    reviewCount: 215,
  },
  {
    id: '5',
    name: 'Chronos Smartwatch',
    description:
      'Stay connected and track your fitness goals with the Chronos Smartwatch. Features a vibrant AMOLED display, heart rate monitor, and GPS.',
    images: [findImage('product-5-1')],
    price: 299.0,
    category: 'Electronics',
    brand: 'Chronos',
    variants: {
      color: ['Midnight Black', 'Silver Frost', 'Rose Gold'],
    },
    rating: 4.6,
    reviewCount: 150,
  },
  {
    id: '6',
    name: 'Modern Ceramic Vase',
    description:
      'An elegant ceramic vase with a minimalist design. Its matte finish and subtle curves make it a perfect centerpiece for any room.',
    images: [findImage('product-6-1')],
    price: 75.0,
    category: 'Home Goods',
    brand: 'IKEA',
    rating: 4.9,
    reviewCount: 60,
  },
  {
    id: '7',
    name: 'The Last Wyvern: A Fantasy Epic',
    description:
      'Dive into a world of magic, dragons, and adventure. This bestselling fantasy novel will keep you on the edge of your seat until the very last page.',
    images: [findImage('product-7-1')],
    price: 29.99,
    category: 'Books',
    brand: 'Penguin Books',
    rating: 4.8,
    reviewCount: 342,
  },
  {
    id: '8',
    name: 'Urban Denim Jacket',
    description:
      'A stylish and durable denim jacket for everyday wear. Features a modern fit with classic detailing, perfect for a casual look.',
    images: [findImage('product-8-1')],
    price: 89.99,
    category: 'Apparel',
    brand: 'Urban Outfitters',
    variants: {
      size: ['S', 'M', 'L'],
      color: ['Classic Blue', 'Washed Black'],
    },
    rating: 4.4,
    reviewCount: 95,
  },
];

export const sellers: Seller[] = [
  {
    id: 'seller-1',
    name: 'Electronics World',
    storeName: 'Electro World',
    status: 'Approved',
    registrationDate: '2023-01-15',
  },
  {
    id: 'seller-2',
    name: 'Fashion Hub',
    storeName: 'Fashion Forward',
    status: 'Approved',
    registrationDate: '2023-03-22',
  },
  {
    id: 'seller-3',
    name: 'Home Decor Inc.',
    storeName: 'Cozy Homes',
    status: 'Pending',
    registrationDate: '2024-05-10',
  },
  {
    id: 'seller-4',
    name: 'Gadget Garage',
    storeName: 'Gadget Garage',
    status: 'Rejected',
    registrationDate: '2024-04-01',
  },
];

export const orders: Order[] = [
  {
    id: 'order-101',
    customerName: 'Alice Johnson',
    items: [
      { ...products[0], quantity: 1, selectedColor: 'Black' },
      { ...products[4], quantity: 1, selectedColor: 'Midnight Black' },
    ],
    total: 499.98,
    status: 'Delivered',
    date: '2024-05-01',
  },
  {
    id: 'order-102',
    customerName: 'Bob Williams',
    items: [{ ...products[1], quantity: 1, selectedSize: 'L' }],
    total: 249.5,
    status: 'Shipped',
    date: '2024-05-18',
  },
  {
    id: 'order-103',
    customerName: 'Charlie Brown',
    items: [
      { ...products[6], quantity: 2 },
      { ...products[5], quantity: 1 },
    ],
    total: 134.98,
    status: 'Processing',
    date: '2024-05-20',
  },
  {
    id: 'order-104',
    customerName: 'David Lee',
    items: [{ ...products[7], quantity: 1, selectedSize: 'M', selectedColor: 'Washed Black' }],
    total: 89.99,
    status: 'Shipped',
    date: '2024-05-26',
  },
];

export const payments: Payment[] = [
    {
      id: 'pay-001',
      resellerName: 'Fashion Forward',
      orderId: 'order-102',
      amount: 24.95,
      status: 'Paid',
      date: '2024-05-25',
    },
    {
      id: 'pay-002',
      resellerName: 'Cozy Homes',
      orderId: 'order-103',
      amount: 13.50,
      status: 'Pending',
      date: '2024-05-22',
    },
      {
      id: 'pay-003',
      resellerName: 'Electro World',
      orderId: 'order-101',
      amount: 50.00,
      status: 'Pending',
      date: '2024-05-15',
    },
    {
      id: 'pay-004',
      resellerName: 'Fashion Forward',
      orderId: 'order-104',
      amount: 15.75,
      status: 'Pending',
      date: '2024-05-28',
    },
  ];

export const adCampaigns: AdCampaign[] = [
  {
    id: 'ad-1',
    productId: '1',
    productName: 'Wireless Over-Ear Headphones',
    sellerId: 'seller-1',
    status: 'Active',
    budget: 100.00,
    startDate: '2024-05-20',
    endDate: '2024-06-20',
    clicks: 150,
    impressions: 12000,
  },
  {
    id: 'ad-2',
    productId: '4',
    productName: 'Comfort-Stride Running Shoes',
    sellerId: 'seller-2',
    status: 'Paused',
    budget: 50.00,
    startDate: '2024-05-15',
    endDate: '2024-06-15',
    clicks: 45,
    impressions: 6500,
  },
    {
    id: 'ad-3',
    productId: '2',
    productName: 'Classic Leather Jacket',
    sellerId: 'seller-2',
    status: 'Ended',
    budget: 75.00,
    startDate: '2024-04-01',
    endDate: '2024-05-01',
    clicks: 220,
    impressions: 18000,
  },
];
