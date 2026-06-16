# 🔌 DeliverHub API Reference

## Firebase Firestore Collections

### 1. Users Collection
**Path**: `/users/{userId}`

Store user account and profile information.

```javascript
{
  uid: string,              // Firebase Auth UID
  email: string,            // User email
  name: string,             // Full name
  phone: string,            // Phone number
  address: string,          // Street address
  city: string,             // City
  zipCode: string,          // Zip/Postal code
  country: string,          // Country
  createdAt: timestamp,     // Account creation date
  updatedAt: timestamp      // Last update date
}
```

**Permissions**:
- Read: User can read only their own profile
- Write: User can write/update only their own profile
- Delete: Not allowed

---

### 2. Orders Collection
**Path**: `/orders/{orderId}`

Store order information and track delivery status.

```javascript
{
  userId: string,                    // Reference to user
  items: [
    {
      id: string,                    // Product ID
      name: string,                  // Product name
      price: number,                 // Unit price
      quantity: number,              // Quantity ordered
      image: string                  // Product emoji/image
    }
  ],
  totalAmount: number,               // Total with delivery fee
  subtotal: number,                  // Subtotal before fees
  deliveryFee: number,               // Delivery charge
  deliveryAddress: {
    address: string,                 // Street address
    city: string,                    // City
    zipCode: string,                 // Zip code
    phone: string                    // Delivery phone
  },
  status: string,                    // pending|processing|shipped|delivered|cancelled
  paymentStatus: string,             // unpaid|pending|paid|failed
  createdAt: timestamp,              // Order creation time
  updatedAt: timestamp,              // Last update time
  processedAt: timestamp,            // When order was processed
  shippedAt: timestamp,              // When order shipped
  deliveredAt: timestamp,            // When order delivered
  estimatedDelivery: timestamp,      // Estimated delivery time
  notes: string                      // Special instructions
}
```

**Permissions**:
- Create: Authenticated users can create orders
- Read: Users can read only their own orders
- Update: Users can update only their own pending orders
- Delete: Not allowed

---

### 3. Products Collection (Optional)
**Path**: `/products/{productId}`

Store product catalog (can also be static in app).

```javascript
{
  name: string,               // Product name
  description: string,        // Product description
  price: number,              // Product price
  category: string,           // Category
  image: string,              // Image URL or emoji
  available: boolean,         // Availability status
  stock: number,              // Stock quantity
  rating: number,             // Average rating (0-5)
  reviews: number,            // Number of reviews
  createdAt: timestamp        // When added
}
```

**Permissions**:
- Read: Public read access
- Write: Admin only

---

### 4. Deliveries Collection (Optional)
**Path**: `/deliveries/{deliveryId}`

Track delivery partner information and status.

```javascript
{
  orderId: string,            // Reference to order
  partnerId: string,          // Delivery partner ID
  status: string,             // pending|assigned|picked|in_transit|delivered
  pickupTime: timestamp,      // When partner picked up
  currentLocation: {
    lat: number,              // Current latitude
    lng: number               // Current longitude
  },
  estimatedArrival: timestamp,// Estimated arrival
  createdAt: timestamp,
  updatedAt: timestamp
}
```

---

## Cloud Functions

### 1. onOrderCreated (Trigger)
**Trigger**: When new order document is created

**What it does**:
- Validates order data
- Updates order status to "processing"
- Records processing timestamp
- Sends confirmation notification

```javascript
exports.onOrderCreated = functions.firestore
  .document('orders/{orderId}')
  .onCreate(async (snap, context) => {
    // Implementation in functions-index.js
  });
```

---

### 2. onOrderStatusChanged (Trigger)
**Trigger**: When order status field changes

**What it does**:
- Detects status changes
- Logs status update
- Sends user notification
- Updates estimated delivery if needed

```javascript
exports.onOrderStatusChanged = functions.firestore
  .document('orders/{orderId}')
  .onUpdate(async (change, context) => {
    // Implementation in functions-index.js
  });
```

---

### 3. updateOrderStatus (Callable)
**Endpoint**: Cloud Function

**Call from app**:
```javascript
const functions = getFunctions();
const updateStatus = httpsCallable(functions, 'updateOrderStatus');

await updateStatus({
  orderId: 'order123',
  status: 'shipped'
});
```

**Parameters**:
- `orderId` (string, required): Order ID
- `status` (string, required): New status

**Validations**:
- User must be authenticated
- Status must be valid
- Can only update own orders

**Response**:
```javascript
{
  success: boolean,
  message: string
}
```

---

### 4. calculateDeliveryFee (Callable)
**Purpose**: Calculate delivery fee based on distance

**Call from app**:
```javascript
const functions = getFunctions();
const calcFee = httpsCallable(functions, 'calculateDeliveryFee');

const result = await calcFee({ distance: 5 });
console.log(result.data.deliveryFee); // $7.50
```

**Parameters**:
- `distance` (number, required): Distance in kilometers

**Formula**:
- Base fee: $5.00
- Per km: $0.50
- Total: $5 + (distance × $0.50)

**Response**:
```javascript
{
  deliveryFee: number
}
```

---

### 5. getOrderTracking (Callable)
**Purpose**: Get real-time order tracking info

**Call from app**:
```javascript
const functions = getFunctions();
const getTracking = httpsCallable(functions, 'getOrderTracking');

const result = await getTracking({ orderId: 'order123' });
console.log(result.data);
```

**Parameters**:
- `orderId` (string, required): Order ID

**Response**:
```javascript
{
  orderId: string,
  status: string,
  estimatedDelivery: timestamp,
  lastUpdate: timestamp,
  location: {
    lat: number,
    lng: number
  }
}
```

**Errors**:
- `not-found`: Order doesn't exist
- `permission-denied`: User doesn't own order
- `unauthenticated`: User not logged in

---

## Authentication Methods

### Email/Password Auth
```javascript
// Signup
await createUserWithEmailAndPassword(auth, email, password);

// Login
await signInWithEmailAndPassword(auth, email, password);

// Logout
await signOut(auth);
```

### Google Sign-In (Ready to add)
```javascript
// Enable in Firebase Console first
// Then use signInWithPopup or signInWithRedirect
```

---

## Real-time Listeners

### Listen to User Orders
```javascript
const q = query(
  collection(db, 'orders'),
  where('userId', '==', userId)
);

const unsubscribe = onSnapshot(q, (snapshot) => {
  const orders = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  console.log(orders);
});

// Cleanup
unsubscribe();
```

### Listen to Single Order
```javascript
const orderRef = doc(db, 'orders', orderId);

const unsubscribe = onSnapshot(orderRef, (doc) => {
  const order = doc.data();
  console.log('Order status:', order.status);
});
```

---

## Error Handling

### Common Firebase Errors

**Authentication**
- `auth/user-not-found`: No user with email
- `auth/wrong-password`: Incorrect password
- `auth/email-already-in-use`: Email taken
- `auth/weak-password`: Password too short

**Firestore**
- `permission-denied`: User not authorized
- `not-found`: Document doesn't exist
- `invalid-argument`: Bad data format
- `unavailable`: Service temporarily down

**Cloud Functions**
- `unauthenticated`: User not logged in
- `permission-denied`: User lacks access
- `internal`: Server error
- `invalid-argument`: Bad parameters

**Error Handling Example**:
```javascript
try {
  await updateUserProfile(data);
} catch (error) {
  switch (error.code) {
    case 'permission-denied':
      Alert.alert('Error', 'You cannot modify this data');
      break;
    case 'network-request-failed':
      Alert.alert('Error', 'Check your internet connection');
      break;
    default:
      Alert.alert('Error', error.message);
  }
}
```

---

## Data Validation Rules

### Email
- Must be valid email format
- Unique across all users
- Required for signup/login

### Password
- Minimum 6 characters
- Required for authentication
- Firebase handles secure storage

### Phone
- Minimum 10 digits
- Can include +, -, (), spaces
- Required for delivery

### Address
- Minimum 5 characters
- Required for checkout
- Stored in user profile and orders

### Order Status
Valid values:
- `pending` - Initial state
- `processing` - Being prepared
- `shipped` - On the way
- `delivered` - Successfully delivered
- `cancelled` - Order cancelled

---

## Rate Limiting

Cloud Functions are rate-limited per user:
- New users: 100 requests/day
- Verified users: 1,000 requests/day

---

## Testing Cloud Functions Locally

```bash
# Start emulator
firebase emulators:start --only functions

# In your app, use emulator endpoint
const functions = getFunctions();
connectFunctionsEmulator(functions, 'localhost', 5001);
```

---

## Deployment

### Deploy Cloud Functions
```bash
firebase deploy --only functions
```

### Deploy Firestore Rules
```bash
firebase deploy --only firestore:rules
```

### Deploy Everything
```bash
firebase deploy
```

---

## Monitoring

### Check Logs
```bash
firebase functions:log
```

### Firebase Console
- Real-time monitoring
- Error tracking
- Performance metrics

---

## Best Practices

✅ **Do**:
- Always validate user authentication
- Use security rules to protect data
- Handle errors gracefully
- Implement rate limiting
- Log important events

❌ **Don't**:
- Expose API keys in client code
- Store sensitive data in local cache
- Make unnecessary database queries
- Ignore error messages
- Leave test data in production

---

## Migration Guide

### Move Products to Firestore
1. Create `/products` collection in Firestore
2. Add product documents
3. Update app to load from Firestore instead of constants
4. Update security rules

### Add Payment Integration
1. Install Stripe SDK
2. Create payment function
3. Update checkout process
4. Add transaction logging

### Add Notifications
1. Set up Firebase Cloud Messaging
2. Request permission in app
3. Store FCM token in user profile
4. Send from Cloud Functions

---

## Version History

- **v1.0.0** (Current)
  - Authentication system
  - Orders and cart management
  - Delivery tracking
  - Cloud Functions

- **v1.1.0** (Planned)
  - Payment integration
  - Push notifications
  - Real-time GPS tracking
  - Admin dashboard

---

**Last Updated**: 2026
**API Version**: 1.0.0
