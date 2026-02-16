export interface Product {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: 'Deal' | 'Bestseller' | 'Prime' | 'Limited';
  category: string;
}

export const categories = [
  "Today's Deals",
  'Customer Service',
  'Registry',
  'Gift Cards',
  'Sell',
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Beauty',
  'Gaming',
  'Books',
  'Sports',
  'Automotive',
  'Pharmacy',
];


export const heroSlides = [
  { image : "/hero-image-01.jpg" },
  { image : "/hero-image-02.jpg" },
  { image : "/hero-image-03.jpg" },
]

export const categoryGridItems = [
  { title: 'Electronics', image: '📱', link: '#' },
  { title: 'Home & Kitchen', image: '🏠', link: '#' },
  { title: 'Fashion', image: '👗', link: '#' },
  { title: 'Beauty', image: '💄', link: '#' },
  { title: 'Gaming', image: '🎮', link: '#' },
  { title: 'Books', image: '📚', link: '#' },
  { title: 'Sports', image: '⚽', link: '#' },
  { title: 'Toys', image: '🧸', link: '#' },
];


export const products: Product[] = [
  { id: 1, title: 'Wireless Noise Cancelling Headphones', price: 79.99, oldPrice: 149.99, rating: 4.5, reviewCount: 12453, image: '🎧', badge: 'Deal', category: 'electronics' },
  { id: 2, title: 'Ultra HD 4K Smart TV 55"', price: 399.99, oldPrice: 599.99, rating: 4.3, reviewCount: 8721, image: '📺', badge: 'Bestseller', category: 'electronics' },
  { id: 3, title: 'Mechanical Gaming Keyboard RGB', price: 59.99, oldPrice: 89.99, rating: 4.6, reviewCount: 5432, image: '⌨️', badge: 'Deal', category: 'electronics' },
  { id: 4, title: 'Portable Bluetooth Speaker Waterproof', price: 34.99, oldPrice: 49.99, rating: 4.4, reviewCount: 9876, image: '🔊', badge: 'Prime', category: 'electronics' },
  { id: 5, title: 'Robot Vacuum Cleaner Smart Mapping', price: 249.99, oldPrice: 399.99, rating: 4.2, reviewCount: 6543, image: '🤖', badge: 'Deal', category: 'home' },
  { id: 6, title: 'Air Fryer XL 5.8QT Digital', price: 69.99, oldPrice: 99.99, rating: 4.7, reviewCount: 15432, image: '🍳', badge: 'Bestseller', category: 'home' },
  { id: 7, title: 'Memory Foam Mattress Topper Queen', price: 89.99, oldPrice: 129.99, rating: 4.1, reviewCount: 4321, image: '🛏️', badge: 'Prime', category: 'home' },
  { id: 8, title: 'LED Desk Lamp with USB Charging', price: 24.99, oldPrice: 39.99, rating: 4.5, reviewCount: 7654, image: '💡', badge: 'Deal', category: 'home' },
  { id: 9, title: 'PS5 DualSense Wireless Controller', price: 49.99, oldPrice: 69.99, rating: 4.8, reviewCount: 23456, image: '🎮', badge: 'Bestseller', category: 'gaming' },
  { id: 10, title: 'Gaming Mouse 16000 DPI RGB', price: 29.99, oldPrice: 54.99, rating: 4.4, reviewCount: 8765, image: '🖱️', badge: 'Deal', category: 'gaming' },
  { id: 11, title: 'Gaming Headset 7.1 Surround', price: 44.99, oldPrice: 79.99, rating: 4.3, reviewCount: 6789, image: '🎧', badge: 'Prime', category: 'gaming' },
  { id: 12, title: 'Ergonomic Gaming Chair', price: 189.99, oldPrice: 299.99, rating: 4.1, reviewCount: 3456, image: '🪑', badge: 'Deal', category: 'gaming' },
  { id: 13, title: "Women's Running Shoes Lightweight", price: 54.99, oldPrice: 89.99, rating: 4.5, reviewCount: 11234, image: '👟', badge: 'Bestseller', category: 'fashion' },
  { id: 14, title: 'Classic Aviator Sunglasses UV400', price: 19.99, oldPrice: 34.99, rating: 4.2, reviewCount: 8901, image: '🕶️', badge: 'Deal', category: 'fashion' },
  { id: 15, title: 'Leather Crossbody Bag', price: 39.99, oldPrice: 64.99, rating: 4.6, reviewCount: 5678, image: '👜', badge: 'Prime', category: 'fashion' },
  { id: 16, title: "Men's Slim Fit Dress Shirt", price: 29.99, oldPrice: 49.99, rating: 4.3, reviewCount: 4567, image: '👔', badge: 'Deal', category: 'fashion' },
  { id: 17, title: 'Vitamin C Serum Anti-Aging', price: 14.99, oldPrice: 29.99, rating: 4.4, reviewCount: 19876, image: '✨', badge: 'Bestseller', category: 'beauty' },
  { id: 18, title: 'Electric Toothbrush Sonic Care', price: 39.99, oldPrice: 69.99, rating: 4.7, reviewCount: 12345, image: '🪥', badge: 'Deal', category: 'beauty' },
  { id: 19, title: 'Hair Dryer Professional Ionic', price: 49.99, oldPrice: 79.99, rating: 4.5, reviewCount: 7890, image: '💨', badge: 'Prime', category: 'beauty' },
  { id: 20, title: 'Moisturizing Face Cream SPF 30', price: 18.99, oldPrice: 34.99, rating: 4.3, reviewCount: 6543, image: '🧴', badge: 'Limited', category: 'beauty' },
  { id: 21, title: 'Smartwatch Fitness Tracker', price: 129.99, oldPrice: 199.99, rating: 4.4, reviewCount: 15678, image: '⌚', badge: 'Deal', category: 'electronics' },
  { id: 22, title: 'Instant Pot Pressure Cooker 6QT', price: 79.99, oldPrice: 119.99, rating: 4.8, reviewCount: 34567, image: '🍲', badge: 'Bestseller', category: 'home' },
  { id: 23, title: 'Nintendo Switch Pro Controller', price: 59.99, oldPrice: 69.99, rating: 4.7, reviewCount: 18765, image: '🕹️', badge: 'Prime', category: 'gaming' },
  { id: 24, title: 'Retinol Night Cream', price: 22.99, oldPrice: 44.99, rating: 4.6, reviewCount: 9012, image: '🌙', badge: 'Deal', category: 'beauty' },
];

export const footer = [
  "condition of use",
  "Privacy notice",
  "Consumer Health Data Privacy",
  "2026 Marketplace"
]


export const getProductsByCategory = (category: string) =>
  products.filter((p) => p.category === category);


export const getDealProducts = () =>
  products.filter((p) => p.badge === 'Deal');