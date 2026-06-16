import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList
} from 'react-native';
import { AuthContext } from '../AuthContext';
import { db } from '../firebaseService';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const OrdersScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'orders'),
      where('userId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersList.sort((a, b) => b.createdAt - a.createdAt));
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#FFA500';
      case 'processing':
        return '#4169E1';
      case 'shipped':
        return '#32CD32';
      case 'delivered':
        return '#228B22';
      default:
        return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'processing':
        return '⚙️';
      case 'shipped':
        return '🚚';
      case 'delivered':
        return '✅';
      default:
        return '❓';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📦 My Orders</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading orders...</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyText}>No orders yet</Text>
          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item: order }) => (
            <TouchableOpacity
              style={styles.orderCard}
              onPress={() => navigation.navigate('OrderDetail', { order })}
            >
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderId}>Order #{order.id.slice(0, 8)}</Text>
                  <Text style={styles.orderDate}>
                    {order.createdAt?.toDate?.()?.toLocaleDateString() || 'N/A'}
                  </Text>
                </View>
                <Text style={[styles.status, { color: getStatusColor(order.status) }]}>
                  {getStatusIcon(order.status)} {order.status}
                </Text>
              </View>

              <View style={styles.orderItems}>
                {order.items.slice(0, 2).map((item, idx) => (
                  <Text key={idx} style={styles.itemName}>
                    • {item.name} x{item.quantity}
                  </Text>
                ))}
                {order.items.length > 2 && (
                  <Text style={styles.moreItems}>
                    +{order.items.length - 2} more items
                  </Text>
                )}
              </View>

              <View style={styles.orderFooter}>
                <Text style={styles.totalAmount}>
                  ${order.totalAmount?.toFixed(2) || '0.00'}
                </Text>
                <Text style={styles.viewDetails}>View Details →</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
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
    padding: 20,
    paddingTop: 40
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    fontSize: 16,
    color: '#999'
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 10
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginBottom: 20
  },
  shopBtn: {
    backgroundColor: '#FF6B00',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8
  },
  shopBtnText: {
    color: '#FFF',
    fontWeight: '600'
  },
  listContent: {
    padding: 12
  },
  orderCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE'
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  orderDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4
  },
  status: {
    fontSize: 14,
    fontWeight: '600'
  },
  orderItems: {
    marginBottom: 12
  },
  itemName: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4
  },
  moreItems: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: '600',
    marginTop: 4
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEE'
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B00'
  },
  viewDetails: {
    fontSize: 12,
    color: '#FF6B00',
    fontWeight: '600'
  }
});

export default OrdersScreen;
