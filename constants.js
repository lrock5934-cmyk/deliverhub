// Sample Products Data
// This can be moved to Firestore later for dynamic loading

export const CATEGORIES = [
  { id: 1, name: 'Electronics', icon: '📱' },
  { id: 2, name: 'Food', icon: '🍕' },
  { id: 3, name: 'Services', icon: '🧹' },
  { id: 4, name: 'Fashion', icon: '👕' },
  { id: 5, name: 'Home', icon: '🏠' },
];

export const PRODUCTS = [
  // Electronics
  {
    id: 1,
    name: 'iPhone 14 Pro',
    price: 999,
    category: 'Electronics',
    image: '📱',
    description: 'Latest iPhone with advanced camera',
    rating: 4.8
  },
  {
    id: 2,
    name: 'MacBook Air',
    price: 1199,
    category: 'Electronics',
    image: '💻',
    description: 'Powerful laptop for professionals',
    rating: 4.9
  },
  {
    id: 3,
    name: 'AirPods Pro',
    price: 249,
    category: 'Electronics',
    image: '🎧',
    description: 'Premium wireless earbuds',
    rating: 4.7
  },
  
  // Food
  {
    id: 4,
    name: 'Pizza Delivery',
    price: 15,
    category: 'Food',
    image: '🍕',
    description: 'Large pepperoni pizza',
    rating: 4.6
  },
  {
    id: 5,
    name: 'Burger Combo',
    price: 12,
    category: 'Food',
    image: '🍔',
    description: 'Burger with fries and drink',
    rating: 4.5
  },
  {
    id: 6,
    name: 'Sushi Box',
    price: 18,
    category: 'Food',
    image: '🍣',
    description: 'Assorted fresh sushi',
    rating: 4.8
  },
  
  // Services
  {
    id: 7,
    name: 'Cleaning Service',
    price: 50,
    category: 'Services',
    image: '🧹',
    description: 'Professional home cleaning',
    rating: 4.7
  },
  {
    id: 8,
    name: 'Laundry Service',
    price: 30,
    category: 'Services',
    image: '👕',
    description: 'Wash, dry, and iron your clothes',
    rating: 4.6
  },
  {
    id: 9,
    name: 'Plumbing Service',
    price: 75,
    category: 'Services',
    image: '🔧',
    description: 'Expert plumbing repairs',
    rating: 4.9
  },
  
  // Fashion
  {
    id: 10,
    name: 'Sneakers',
    price: 89,
    category: 'Fashion',
    image: '👟',
    description: 'Comfortable running shoes',
    rating: 4.5
  },
  {
    id: 11,
    name: 'T-Shirt',
    price: 19,
    category: 'Fashion',
    image: '👕',
    description: 'Premium cotton t-shirt',
    rating: 4.4
  },
  
  // Home
  {
    id: 12,
    name: 'Coffee Maker',
    price: 45,
    category: 'Home',
    image: '☕',
    description: 'Automatic drip coffee maker',
    rating: 4.7
  },
];

// Order statuses
export const ORDER_STATUSES = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

// Order status display info
export const ORDER_STATUS_INFO = {
  pending: {
    icon: '⏳',
    label: 'Pending',
    color: '#FFA500',
    description: 'Order received, awaiting confirmation'
  },
  processing: {
    icon: '⚙️',
    label: 'Processing',
    color: '#4169E1',
    description: 'Your order is being prepared'
  },
  shipped: {
    icon: '🚚',
    label: 'Shipped',
    color: '#32CD32',
    description: 'Order is on the way'
  },
  delivered: {
    icon: '✅',
    label: 'Delivered',
    color: '#228B22',
    description: 'Order has been delivered'
  },
  cancelled: {
    icon: '❌',
    label: 'Cancelled',
    color: '#DC143C',
    description: 'Order has been cancelled'
  }
};

export default {
  CATEGORIES,
  PRODUCTS,
  ORDER_STATUSES,
  ORDER_STATUS_INFO
};
