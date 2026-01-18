export interface Review {
  id: string;
  username: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'planner' | 'sticker' | 'art' | 'template';
  description: string;
  image: string;
  tags: string[];
  isNew?: boolean;
  pdfUrl?: string; // URL for the uploaded PDF file
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface AIRecommendation {
  productIds: string[];
  message: string;
}

export enum AppView {
  HOME = 'HOME',
  SHOP = 'SHOP',
  PRODUCT = 'PRODUCT', // Detail view
  ABOUT = 'ABOUT',
  UPLOAD = 'UPLOAD', // New view for uploading products
}