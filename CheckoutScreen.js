import React, { useContext, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert
} from 'react-native';
import { AuthContext } from '../AuthContext';
import { CartContext } from '../CartContext';
import { db } from '../firebaseService';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const CheckoutScreen = ({ navigation }) => {
  const { userProfile } = useContext(AuthContext);
  const { cartItems, getTotalPrice, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const [address, setAddress] = useState(userProfile?.address || '');
  const [city, setCity] = useState(userProfile?.city || '');
  const [zipCode, setZipCode] = useState(userProfile?.zipCode || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!address || !city || !zipCode || !phone) {
      Alert.alert('Error', 'Please fill in all delivery details');
      return;
    }

    setLoading(true);
    try {
      // Create order in Firestore
      const orderData = {
        userId: user.uid,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: getTotalPrice() + 5,
        deliveryAddress: { address, city, zipCode, phone },
        status: 'pending',
        createdAt: serverTimestamp(),
        estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000) // 2 hours from now
      };

      const orderRef = await addDoc(collection(db, 'orders'), orderData);

      Alert.alert('Success', `Order placed! Order ID: ${orderRef.id}`, [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            navigation.navigate('Orders');
          }
        }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to place order: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const total = getTotalPrice() + 5;

  return (
    <View style={st
    .container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>🛍 Checkout</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {cartItems.map(item => (
            <View key={item.id} style={styles.summaryItem}>
              <Text style={styles.itemText}>
                {item.name} x{item.quantity}
              </Text>
              <Text style={styles.itemPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text>Subtotal:</Text>
            <Text>${getTotalPrice().toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Delivery Fee:</Text>
            <Text>$5.00</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Street Address</Text>
            <TextInput
              style={styles.input}
              placeholder="123 Main Street"
              value={address}
              onChangeText={setAddress}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>City</Text>
            <TextInput
              style={styles.input}
              placeholder="New York"
              value={city}
              onChangeText={setCity}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Zip Code</Text>
              <TextInput
                style={styles.input}
                placeholder="10001"
                value={zipCode}
                onChangeText={setZipCode}
              />
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                placeholder="+1234567890"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentOption}>
            <Text style={styles.paymentIcon}>💳</Text>
            <View style={styles.paymentInfo}>
              <Text style={styles.paymentMethod}>Credit Card</Text>
              <Text style={styles.paymentDetails}>**** **** **** 1234</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.changePayment}>
            <Text style={styles.changeText}>Change Payment Method</Text>
          </TouchableOpacity>
        </View>

        {/* Terms */}
        <View style={styles.section}>
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              ✓ I agree to the terms and conditions
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={styles.bottomAction}>
        <TouchableOpacity
          style={[styles.placeOrderBtn, loading && styles.btnDisabled]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          <Text style={styles.placeOrderText}>
            {loading ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  header: {
    backgroundColor: '#FF6B00',
    padding: 16,
    paddingTop: 40,
    flexDirection: 'row',
    alignItems: 'center'
  },
  backBtn: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 12
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1
  },
  content: {
    flex: 1,
    paddingBottom: 100
  },
  section: {
    backgroundColor: '#FFF',
    margin: 12,
    padding: 16,
    borderRadius: 8
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  itemText: {
    fontSize: 14,
    color: '#666'
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333'
  },
  divider: {
    height: 1,
    backgroundColor: '#DDD',
    marginVertical: 10
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    fontSize: 14,
    color: '#666'
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B00'
  },
  inputGroup: {
    marginBottom: 12
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#F9F9F9',
    fontSize: 14
  },
  row: {
    flexDirection: 'row'
  },
  paymentOption: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  paymentIcon: {
    fontSize: 32,
    marginRight: 12
  },
  paymentInfo: {
    flex: 1
  },
  paymentMethod: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333'
  },
  paymentDetails: {
    fontSize: 12,
    color: '#999',
    marginTop: 4
  },
  changePayment: {
    paddingVertical: 8
  },
  changeText: {
    color: '#FF6B00',
    fontSize: 14,
    fontWeight: '600'
  },
  termsContainer: {
    paddingVertical: 10
  },
  termsText: {
    fontSize: 14,
    color: '#666'
  },
  bottomAction: {
    padding: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#DDD'
  },
  placeOrderBtn: {
    backgroundColor: '#FF6B00',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center'
  },
  btnDisabled: {
    opacity: 0.6
  },
  placeOrderText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold'
  }
});

export default CheckoutScreen;
