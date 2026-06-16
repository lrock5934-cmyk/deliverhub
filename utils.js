// Utility functions for the app

// Format currency
export const formatCurrency = (amount) => {
  return `$${Number(amount).toFixed(2)}`;
};

// Format date
export const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A';
  
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  };
  return date.toLocaleDateString('en-US', options);
};

// Validate email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number
export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

// Get order status badge color
export const getStatusColor = (status) => {
  switch (status) {
    case 'pending':
      return '#FFA500';
    case 'processing':
      return '#4169E1';
    case 'shipped':
      return '#32CD32';
    case 'delivered':
      return '#228B22';
    case 'cancelled':
      return '#DC143C';
    default:
      return '#999';
  }
};

// Calculate delivery estimate
export const calculateDeliveryEstimate = () => {
  const now = new Date();
  const estimate = new Date(now.getTime() + 2 * 60 * 60 * 1000); // 2 hours
  return estimate;
};

// Generate order ID (short version)
export const shortenId = (id) => {
  return id.substring(0, 8).toUpperCase();
};

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Calculate total items in array
export const calculateTotalItems = (items) => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

// Calculate total price
export const calculateTotalPrice = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};
