const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

const db = admin.firestore();

// Trigger when a new order is created
exports.onOrderCreated = functions.firestore
  .document('orders/{orderId}')
  .onCreate(async (snap, context) => {
    const order = snap.data();
    const orderId = context.params.orderId;

    try {
      // Get user info
      const userDoc = await db.collection('users').doc(order.userId).get();
      const user = userDoc.data();

      // Update order status
      await db.collection('orders').doc(orderId).update({
        status: 'processing',
        processedAt: admin.firestore.FieldValue.serverTimestamp()
      });

      console.log(`Order ${orderId} created and being processed`);

      // Simulate order processing (in real app, send notifications)
      // You could integrate email/SMS services here

      return null;
    } catch (error) {
      console.error(`Error processing order ${orderId}:`, error);
      return null;
    }
  });

// Trigger when order status changes
exports.onOrderStatusChanged = functions.firestore
  .document('orders/{orderId}')
  .onUpdate(async (change, context) => {
    const newData = change.after.data();
    const previousData = change.before.data();
    const orderId = context.params.orderId;

    // If status changed
    if (newData.status !== previousData.status) {
      console.log(`Order ${orderId} status changed to ${newData.status}`);

      // Here you could:
      // 1. Send notification to user
      // 2. Send SMS update
      // 3. Trigger delivery partner assignment
      // 4. Update real-time tracking
    }

    return null;
  });

// Callable function to update order status
exports.updateOrderStatus = functions.https.onCall(async (data, context) => {
  // Verify user is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'User must be authenticated'
    );
  }

  const { orderId, status } = data;
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'Invalid order status'
    );
  }

  try {
    await db.collection('orders').doc(orderId).update({
      status,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return { success: true, message: `Order status updated to ${status}` };
  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});

// Callable function to calculate delivery fee based on distance
exports.calculateDeliveryFee = functions.https.onCall(async (data, context) => {
  const { distance } = data;

  // Base fee + per km charge
  const baseFee = 5;
  const perKmFee = 0.5;
  const deliveryFee = baseFee + (distance * perKmFee);

  return { deliveryFee: Math.round(deliveryFee * 100) / 100 };
});

// Callable function to get order tracking info
exports.getOrderTracking = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'User must be authenticated'
    );
  }

  const { orderId } = data;

  try {
    const orderDoc = await db.collection('orders').doc(orderId).get();

    if (!orderDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Order not found');
    }

    const order = orderDoc.data();

    // Verify user owns this order
    if (order.userId !== context.auth.uid) {
      throw new functions.https.HttpsError(
        'permission-denied',
        'User does not own this order'
      );
    }

    return {
      orderId,
      status: order.status,
      estimatedDelivery: order.estimatedDelivery,
      lastUpdate: order.updatedAt,
      location: {
        lat: 40.7128,
        lng: -74.0060
      }
    };
  } catch (error) {
    throw new functions.https.HttpsError('internal', error.message);
  }
});

console.log('Cloud Functions initialized successfully');
