# DeliverHub - Setup Instructions

## Complete Setup Guide

### Phase 1: Firebase Project Setup (5-10 minutes)

#### 1.1 Create Firebase Project
1. Visit https://console.firebase.google.com/
2. Click "Add Project"
3. Enter project name: "DeliverHub" (or your choice)
4. Uncheck "Enable Google Analytics" (optional)
5. Click "Create Project"
6. Wait for project to be created

#### 1.2 Enable Authentication
1. In left sidebar, click "Authentication"
2. Click "Get started"
3. Under "Sign-in method", click "Email/Password"
4. Enable "Email/Password"
5. Click "Save"

Optional - Add Google Sign-In:
1. Click "Google" in Sign-in methods
2. Enable it
3. Choose support email
4. Click "Save"

#### 1.3 Create Firestore Database
1. In left sidebar, click "Firestore Database"
2. Click "Create database"
3. Choose location (select closest to you)
4. Click "Next"
5. Select "Start in test mode"
6. Click "Enable"

#### 1.4 Get Firebase Config
1. Click the gear icon (Project Settings)
2. Go to "General" tab
3. Scroll down to "Your apps" section
4. Click "Web" (or add if not present)
5. Copy the entire config object

#### 1.5 Update App Configuration
1. Open `firebaseService.js` in the app folder
2. Replace the placeholder config with your Firebase credentials:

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

---

### Phase 2: Setup Firestore Security Rules (3 minutes)

1. In Firebase Console, go to "Firestore Database"
2. Click on "Rules" tab
3. Delete existing rules
4. Copy the contents of `firestore-rules.txt` from your project
5. Paste into the Rules editor
6. Click "Publish"

---

### Phase 3: Local Development Setup (10 minutes)

#### 3.1 Install Node.js
- Download from https://nodejs.org/ (LTS version)
- Install and verify: `node --version`

#### 3.2 Install Expo CLI
```bash
npm install -g expo-cli
```

#### 3.3 Install Project Dependencies
```bash
cd c:\Users\USER\Desktop\app
npm install
```

Wait for all dependencies to install (3-5 minutes)

#### 3.4 Test the App
```bash
npm start
```

You should see:
```
Metro waiting on exp://192.168.1.x:19000
```

---

### Phase 4: Run the App

#### Option A: Run on Phone (Recommended)
1. Download "Expo Go" app from App Store or Google Play
2. In your terminal, press `w` and scan the QR code with Expo Go
3. App should start loading

#### Option B: Run on Android Emulator
1. Have Android Studio installed with emulator
2. In terminal, press `a`
3. Emulator will start and load app

#### Option C: Run on iOS Simulator (Mac only)
1. Have Xcode installed
2. In terminal, press `i`
3. Simulator will start

---

### Phase 5: Test User Authentication

#### 5.1 Create Test Account
1. On app signup screen, enter:
   - Name: "Test User"
   - Email: "test@example.com"
   - Password: "test123456"
2. Click "Sign Up"
3. Should be redirected to home screen

#### 5.2 Login with Test Account
1. On login screen, enter:
   - Email: "test@example.com"
   - Password: "test123456"
2. Click "Login"
3. Should see home screen with welcome message

#### 5.3 Verify Firestore
1. In Firebase Console → Firestore Database
2. Click on "users" collection
3. You should see a document with your user ID
4. Verify the data matches what you entered

---

### Phase 6: Test Core Features

#### 6.1 Update Profile
1. Tap "👤 Profile" tab
2. Click "Edit"
3. Fill in:
   - Phone: "+1234567890"
   - Address: "123 Main St"
   - City: "New York"
   - Zip: "10001"
4. Click "Save Changes"
5. Verify data saves (can see in Firestore)

#### 6.2 Add to Cart
1. On Home screen, scroll down to "Popular Products"
2. Tap a product (e.g., "iPhone 14 Pro")
3. Tap "🛒" (Cart) tab
4. Should see product in cart
5. Try adjusting quantity with +/- buttons

#### 6.3 Checkout
1. In Cart, click "Proceed to Checkout"
2. Fill in delivery address
3. Review order total
4. Click "Place Order"
5. Should see success message with Order ID

#### 6.4 View Orders
1. Click "📦 Orders" tab
2. Should see your order
3. Tap order to see details

#### 6.5 Verify in Firestore
1. Firebase Console → Firestore Database
2. Check "orders" collection
3. Verify order document contains all details

---

### Phase 7: Deploy Cloud Functions (Optional)

#### 7.1 Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### 7.2 Login to Firebase
```bash
firebase login
```

#### 7.3 Initialize Firebase Project
```bash
firebase init functions
```

Select:
- Choose your Firebase project
- Language: JavaScript
- ESLint: Yes (optional)

#### 7.4 Add Cloud Functions Code
1. Move `functions-index.js` content to `functions/index.js`
2. Move `functions-package.json` to `functions/package.json`
3. Install functions dependencies:

```bash
cd functions
npm install
```

#### 7.5 Deploy Functions
```bash
firebase deploy --only functions
```

---

### Phase 8: Common Issues & Solutions

#### Issue: "Firebase config is not defined"
**Solution:**
- Check `firebaseService.js` has correct Firebase config
- Verify API key is not empty

#### Issue: "Authentication not working"
**Solution:**
- Ensure Email/Password auth is enabled in Firebase
- Check Firestore Rules are published
- Clear app cache: `expo start --clear`

#### Issue: "Can't see orders in Firestore"
**Solution:**
- Verify Firestore Rules allow read/write
- Check user ID matches in both documents
- Ensure Firestore database is created

#### Issue: "Emulator is slow"
**Solution:**
- Reduce animations in device settings
- Close other apps
- Try Expo Go on real device instead

---

### Phase 9: Next Steps

✅ **App is now working!** Here's what you can do next:

1. **Add Payment Gateway**
   - Integrate Stripe or PayPal
   - Update `CheckoutScreen.js`

2. **Add Real-time Notifications**
   - Set up Firebase Cloud Messaging (FCM)
   - Add push notifications for order updates

3. **Build Admin Dashboard**
   - Create web admin panel
   - Monitor orders and users
   - Update order status manually

4. **Add Live Tracking**
   - Integrate Google Maps
   - Show delivery partner location
   - Real-time GPS updates

5. **Add Rating System**
   - Allow users to rate orders
   - Show ratings on products
   - Build reputation system

---

### Phase 10: Deployment

#### For Testing
- Use Expo Go app (unlimited testing)
- Share QR code link: https://expo.dev/@yourname/deliverhub

#### For Production
1. **iOS**
   ```bash
   expo build:ios
   ```
   - Upload to Apple TestFlight
   - Then App Store

2. **Android**
   ```bash
   expo build:android
   ```
   - Upload to Google Play Console

---

## 📞 Support Resources

- **Firebase Docs**: https://firebase.google.com/docs
- **React Native**: https://reactnative.dev/docs/getting-started
- **Expo**: https://docs.expo.dev/
- **Navigation**: https://reactnavigation.org/docs/getting-started

---

## ✨ Congratulations!

Your order and delivery app is now live and ready to use. Test thoroughly and customize to match your business needs.

**Happy building! 🚀**
