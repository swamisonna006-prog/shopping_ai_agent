import { Order, RefundStatus, TrackingInfo, ProductInfo } from '../types';

export const mockOrders: Order[] = [
  {
    id: "1001",
    date: "July 04, 2026",
    status: "Delivered",
    amount: 10360,
    items: "Premium Noise-Cancelling Headphones",
    image: "headphones",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1002",
    date: "July 05, 2026",
    status: "Shipped",
    amount: 15200,
    items: "Mechanical Keyboard Pro",
    image: "keyboard",
    address: "456 Oak Avenue, San Francisco, CA 94102",
    paymentMethod: "Mastercard ending in 8812"
  },
  {
    id: "1003",
    date: "July 05, 2026",
    status: "Processing",
    amount: 3960,
    items: "Ergonomic Office Mouse",
    image: "mouse",
    address: "789 Pine Lane, Seattle, WA 98101",
    paymentMethod: "Apple Pay"
  },
  {
    id: "1004",
    date: "July 02, 2026",
    status: "Canceled",
    amount: 2390,
    items: "Vibrant RGB Desk Mat",
    image: "deskmat",
    address: "222 Birch Street, Chicago, IL 60601",
    paymentMethod: "PayPal"
  },
  {
    id: "1005",
    date: "July 01, 2026",
    status: "Delivered",
    amount: 6320,
    items: "Multi-Port USB-C Hub 8-in-1",
    image: "hub",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1006",
    date: "June 28, 2026",
    status: "Delivered",
    amount: 2840,
    items: "Dual Fast Charger 65W GaN",
    image: "charger",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1007",
    date: "June 25, 2026",
    status: "Delivered",
    amount: 4800,
    items: "Aluminum Laptop Stand Lift",
    image: "stand",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1008",
    date: "June 24, 2026",
    status: "Delivered",
    amount: 1200,
    items: "AAA Rechargeable Batteries 8-Pack",
    image: "batteries",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Apple Pay"
  },
  {
    id: "1009",
    date: "June 20, 2026",
    status: "Refunded",
    amount: 7040,
    items: "Smart Wi-Fi LED Desk Lamp",
    image: "lamp",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1010",
    date: "June 18, 2026",
    status: "Delivered",
    amount: 8800,
    items: "Web Camera HD 1080p AutoFocus",
    image: "webcam",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1011",
    date: "June 15, 2026",
    status: "Delivered",
    amount: 3600,
    items: "Bluetooth Speaker Portable Mini",
    image: "speaker",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Apple Pay"
  },
  {
    id: "1012",
    date: "June 12, 2026",
    status: "Delivered",
    amount: 2000,
    items: "Desk Ring Light with Stand 10\"",
    image: "ringlight",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1013",
    date: "June 10, 2026",
    status: "Canceled",
    amount: 3190,
    items: "Leather Sleeve Case Laptop 14\"",
    image: "sleeve",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "PayPal"
  },
  {
    id: "1014",
    date: "June 08, 2026",
    status: "Delivered",
    amount: 12000,
    items: "SSD 1TB Portable External USB-C",
    image: "ssd",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1015",
    date: "June 05, 2026",
    status: "Delivered",
    amount: 14320,
    items: "Monitor Arms Desk Mount Dual",
    image: "monitorarm",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1016",
    date: "June 03, 2026",
    status: "Delivered",
    amount: 1000,
    items: "Magnetic Cable Organizer Clips",
    image: "cableclips",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Apple Pay"
  },
  {
    id: "1017",
    date: "May 28, 2026",
    status: "Delivered",
    amount: 1760,
    items: "Memory Foam Keyboard Wrist Rest",
    image: "wristrest",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1018",
    date: "May 25, 2026",
    status: "Delivered",
    amount: 4000,
    items: "Smart Power Strip Surge Protector",
    image: "powerstrip",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1019",
    date: "May 20, 2026",
    status: "Delivered",
    amount: 1320,
    items: "Screen Wipes Cleaning Kit",
    image: "wipes",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  },
  {
    id: "1020",
    date: "May 15, 2026",
    status: "Delivered",
    amount: 2720,
    items: "Wireless Mouse Pad QI Charger",
    image: "mousepad",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Visa ending in 4242"
  }
];

export const mockRefunds: Record<string, RefundStatus> = {
  "1001": {
    orderId: "1001",
    amount: 10360,
    status: "Completed",
    dateRefunded: "July 05, 2026",
    payment: "Visa ending in 4242"
  },
  "1004": {
    orderId: "1004",
    amount: 2390,
    status: "Completed",
    dateRefunded: "July 03, 2026",
    payment: "PayPal"
  },
  "1009": {
    orderId: "1009",
    amount: 7040,
    status: "Completed",
    dateRefunded: "June 22, 2026",
    payment: "Visa ending in 4242"
  }
};

export const mockTracking: Record<string, TrackingInfo> = {
  "1001": {
    orderId: "1001",
    carrier: "FedEx",
    trackingNumber: "FDX-99882211",
    estDelivery: "Delivered on July 5",
    steps: [
      { label: "Ordered Placed", date: "July 04, 10:21 AM", status: "completed" },
      { label: "Shipped", date: "July 04, 02:40 PM", status: "completed" },
      { label: "Out for Delivery", date: "July 05, 08:15 AM", status: "completed" },
      { label: "Delivered", date: "July 05, 12:30 PM", status: "completed" }
    ]
  },
  "1002": {
    orderId: "1002",
    carrier: "UPS",
    trackingNumber: "UPS-1Z99AA99",
    estDelivery: "Expected July 8, by 8:00 PM",
    steps: [
      { label: "Ordered Placed", date: "July 05, 09:12 AM", status: "completed" },
      { label: "Shipped", date: "July 05, 04:30 PM", status: "completed" },
      { label: "In Transit", date: "July 06, 06:00 AM", status: "current" },
      { label: "Delivered", date: "--", status: "upcoming" }
    ]
  },
  "1003": {
    orderId: "1003",
    carrier: "DHL",
    trackingNumber: "DHL-88772299",
    estDelivery: "Expected July 9, by 5:00 PM",
    steps: [
      { label: "Ordered Placed", date: "July 05, 11:30 AM", status: "completed" },
      { label: "Processing", date: "July 05, 12:00 PM", status: "current" },
      { label: "Shipped", date: "--", status: "upcoming" },
      { label: "Delivered", date: "--", status: "upcoming" }
    ]
  }
};

export const mockProducts: ProductInfo[] = [
  {
    id: "P101",
    name: "Aura Pro Wireless Headphones",
    price: 12000,
    description: "Active Hybrid Noise-Cancelling over-ear headphones with 45 hours playtime, memory foam cups, and spatial audio.",
    rating: 4.8,
    reviews: 1240,
    image: "headphones"
  },
  {
    id: "P102",
    name: "KeyCraft Pro Mechanical Keyboard",
    price: 10400,
    description: "75% layout hot-swappable mechanical keyboard featuring customized linear silent switches, double-shot PBT keycaps, and RGB backlighting.",
    rating: 4.7,
    reviews: 843,
    image: "keyboard"
  },
  {
    id: "P103",
    name: "ErgoGlide Vertical Mouse",
    price: 4800,
    description: "Wireless vertical ergonomic mouse with customizable DPI, natural handshake grip posture, and multi-device connection.",
    rating: 4.6,
    reviews: 512,
    image: "mouse"
  }
];
