export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  sizes: string[];
  imageUrl?: string;
  createdAt?: Date;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Order {
  id?: number;
  userId?: number;
  items: CartItem[];
  total: number;
  shippingAddress: ShippingAddress;
  paymentDetails: PaymentDetails;
  status?: string;
  createdAt?: Date;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface PaymentDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export interface OrderItem {
  orderId: number;
  productId: number;
  productName: string;
  price: number;
  size: string;
  quantity: number;
}
