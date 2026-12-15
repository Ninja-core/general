import type { Product } from './product';

export interface CartItem {
  product: Product;
  selectedSize: string;
  unitPrice: number;
  unitMrp: number;
  quantity: number;
}

export interface CheckoutCustomerInfo {
  fullName: string;
  phone: string;
  address: string;
  pincode: string;
  landmark?: string;
  notes?: string;
  paymentMethod: 'cod' | 'upi' | 'whatsapp';
}

export type OrderStatusStep = 'Placed' | 'Packed' | 'Out for Delivery' | 'Delivered';

export interface LocalOrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  paymentMethod: 'cod' | 'upi' | 'whatsapp';
  items: {
    id: string;
    name: string;
    size: string;
    quantity: number;
    unitPrice: number;
    image: string;
  }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatusStep;
}
