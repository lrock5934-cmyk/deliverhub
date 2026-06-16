# 📦 DeliverHub - Order & Delivery App

A full-featured React Native mobile application for ordering goods and services with real-time delivery tracking, powered by Firebase backend.

## 🎯 Features

### ✅ User Authentication
- Email/Password signup and login
- Secure password validation
- Google Sign-In support (ready to add)
- Session persistence

### ✅ User Profile Management
- Edit profile information (name, email, phone)
- Save delivery address (street, city, zip code)
- View account settings
- Password reset capability

### ✅ Product Catalog
- Browse products by category (Electronics, Food, Services)
- Search functionality
- Product filtering
- Detailed product view

### ✅ Shopping Cart
- Add/remove items from cart
- Update quantities
- Calculate totals with delivery fees
- Cart persistence

### ✅ Checkout & Orders
- Delivery address confirmation
- Payment method selection
- Order creation with Firestore
- Real-time order confirmation

### ✅ Order Management
- View order history
- Track order status (pending, processing, shipped, delivered)
- Order details and items
- Real-time status updates

### ✅ Delivery Tracking
- Order status visualization
- Estimated delivery time
- Location-based tracking (ready for live GPS)
- Delivery partner info (extensible)

### ✅ Backend (Firebase Cloud Functions)
- Order processing automation
- Status change triggers
- Delivery fee calculation
- Order tracking API

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Firebase account (free tier works)
- Expo CLI: `npm install -g expo-cli`
- Git

### Step 1: Setup Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable:
   - ✅ Authentication (Email/Password)
   - ✅ Firestore Database
   - ✅ Cloud Functions
4. Go to Project Settings (gear icon) → Web app
5. Copy your config values
6. Update `firebaseService.js` with your config:

```javascript
const firebaseConfig = {
   apiKey: "AIzaSyC7eZzKMdjeZPEn4RyypHThoFG1oLkWAi4",
  authDomain: "deliviryhub.firebaseapp.com",
  projectId: "deliviryhub",
  storageBucket: "deliviryhub.firebasestorage.app",
  messagingSenderId: "427855275217",
  appId: "1:427855275217:web:ef64b415f78c2610e151f0",
  measurementId: "G-C71JDE0VWP"
};
```

### Step 2: Setup Firestore Security Rules

1. In Firebase Console → Firestore Database → Rules
2. Replace all rules with content from `firestore-rules.txt`
3. Click "Publish"

### Step 3: Install Dependencies

```bash
cd c:\Users\USER\Desktop\app
npm install
```

### Step 4: Run the App

```bash
npm start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo app on real device

---

## 📁 Project Structure

```
app/
├── App.js                      # Main app entry, navigation setup
├── AuthContext.js              # Authentication state management
├── CartContext.js              # Shopping cart state management
├── firebaseService.js          # Firebase initialization
├── SplashScreen.js             # Loading screen
│
├── Screens/
│   ├── LoginScreen.js          # User login
│   ├── SignupScreen.js         # New account creation
│   ├── HomeScreen.js           # Product browsing
│   ├── CartScreen.js           # Shopping cart view
│   ├── CheckoutScreen.js       # Order creation
│   ├── OrdersScreen.js         # Order history
│   └── ProfileScreen.js        # User profile & settings
│
├── functions/
│   ├── index.js                # Cloud Functions (order processing, notifications)
│   └── package.json
│
├── firebaseService.js          # Firebase config and initialization
├── firestore-rules.txt         # Firestore security rules
├── package.json                # App dependencies
└── firebase.json               # Firebase configuration
```

---

## 🗄️ Firestore Database Schema

### Users Collection
```
/users/{userId}
{
  uid: string,
  email: string,
  name: string,
  phone: string,
  address: string,
  city: string,
  zipCode: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Orders Collection
```
/orders/{orderId}
{
  userId: string (reference to user),
  items: [
    { id, name, price, quantity }
  ],
  totalAmount: number,
  deliveryAddress: {
    address: string,
    city: string,
    zipCode: string,
    phone: string
  },
  status: "pending" | "processing" | "shipped" | "delivered",
  createdAt: timestamp,
  estimatedDelivery: timestamp,
  processedAt: timestamp
}
```

### Products Collection (optional, for dynamic catalog)
```
/products/{productId}
{
  name: string,
  price: number,
  category: string,
  description: string,
  image: string,
  available: boolean
}
```

---

## 🔧 Configuration

### Environment Variables
Create a `.env` file (optional for sensitive config):
```
FIREBASE_apiKey: "AIzaSyC7eZzKMdjeZPEn4RyypHThoFG1oLkWAi4",
FIREBASE_projectId: "deliviryhub",
```

### App Branding
- Logo/Color: Update hex color `#FF6B00` in all screens (orange theme)
- App Name: "DeliverHub" (update in package.json and constants)

---

## 🚀 Deployment

### Deploy React Native App

1. **For Internal Testing:**
   ```bash
   npm start
   ```

2. **For Production (with Expo):**
   ```bash
   expo build:android
   expo build:ios
   ```

3. **Publish to App Stores:**
   - Google Play Store: Use Android build
   - Apple App Store: Use iOS build

### Deploy Cloud Functions

```bash
# From functions directory
firebase deploy --only functions
```

---

## 📝 Core Features Implementation Details

### Authentication Flow
```
User Input → Firebase Auth → Create Firestore User Profile → Load App
```

### Order Flow
```
Browse Products → Add to Cart → Checkout → Place Order → 
Create Firestore Doc → Trigger Cloud Function → Update Status → Show Confirmation
```

### Real-time Updates
- Cart updates locally
- Orders sync with Firestore (real-time listeners)
- Order status changes trigger notifications

---

## 🔐 Security Features

✅ **Firestore Rules**: Users can only access their own data
✅ **Authentication**: Required for all operations
✅ **Password Hashing**: Firebase Auth handles security
✅ **Data Validation**: Front-end input validation
✅ **HTTPS**: All Firebase communications encrypted

---

## 🛠️ Customization Guide

### Add New Screen
1. Create `NewScreen.js` in root directory
2. Add to App.js navigation stack
3. Use AuthContext/CartContext as needed

### Add Payment Integration
1. Install Stripe: `npm install @stripe/stripe-react-native`
2. Add payment logic in `CheckoutScreen.js`
3. Update order creation to include payment ID

### Add Push Notifications
1. Set up Firebase Cloud Messaging (FCM)
2. Request notification permissions
3. Add token to user profile
4. Send from Cloud Functions

### Add Order Tracking Map
1. Install: `npm install react-native-maps`
2. Add MapView to tracking screen
3. Update delivery location from backend

---

## 🐛 Troubleshooting

### App won't start
- Clear cache: `expo start --clear`
- Restart Metro bundler
- Check Firebase config in `firebaseService.js`

### Authentication not working
- Verify Firebase credentials
- Check email/password validation rules
- Enable Email/Password auth in Firebase Console

### Orders not creating
- Check Firestore Rules are published
- Verify user is authenticated
- Check browser console for errors

### Real-time updates not syncing
- Ensure Firestore listeners are active
- Check network connection
- Verify user has read permissions

---

## 📚 Next Steps / Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Real-time GPS tracking with delivery partners
- [ ] Push notifications for order updates
- [ ] Rating & review system
- [ ] Coupon/promo code system
- [ ] Admin dashboard
- [ ] Analytics and reporting
- [ ] Multi-language support
- [ ] AI-powered recommendations
- [ ] Chat support with delivery partners

---

## 📄 License
Open source - feel free to modify and distribute

## 🤝 Support
For issues or questions, check the troubleshooting section or review Firebase documentation.

---

**Built with ❤️ using React Native + Firebase**
