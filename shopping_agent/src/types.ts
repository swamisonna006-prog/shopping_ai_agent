export interface Order {
  id: string;
  date: string;
  status: 'Delivered' | 'Shipped' | 'Processing' | 'Canceled' | 'Refunded';
  amount: number;
  items: string;
  image: string;
  address: string;
  paymentMethod: string;
}

export interface RefundStatus {
  orderId: string;
  amount: number;
  status: 'Initiated' | 'Processing' | 'Completed' | 'Failed';
  dateRefunded: string;
  payment: string;
}

export interface TrackingStep {
  label: string;
  date: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface TrackingInfo {
  orderId: string;
  steps: TrackingStep[];
  carrier: string;
  trackingNumber: string;
  estDelivery: string;
}

export interface ProductInfo {
  id: string;
  name: string;
  price: number;
  description: string;
  rating: number;
  reviews: number;
  image: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  cardType?: 'order-details' | 'tracking' | 'refund-status' | 'product-info';
  cardData?: any;
}
