
import React from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  imageUrl: string;
  gallery?: string[];
  isNew?: boolean;
  rating: number;
  brand: string;
  description: string;
  specs?: Record<string, string>;
  variants?: {
    colors?: string[];
    sizes?: string[];
  };
}

export interface Category {
  id: string;
  name: string;
  count?: number;
  imageUrl?: string;
  icon?: React.ReactNode;
  gridSpan?: string;
  description?: string;
}

export interface Vendor {
  id: string;
  name: string;
  productCount: number;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  memberSince: string;
  tier: 'Standard' | 'Silver' | 'Gold' | 'Platinum';
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    imageUrl: string;
  }[];
}
