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

const HomeScreen = ({ navigation }) => {
  const { userProfile, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('products');

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', onPress: () => { } },
      {
        text: 'Logout',
        onPress: async () => {
          await logout();
        }
      }
    ]);
  };

  const products = [
    { id: 1, name: 'iPhone 14 Pro', price: 999, category: 'Electronics', image: '📱' },
    { id: 2, name: 'MacBook Air', price: 1199, category: 'Electronics', image: '💻' },
    { id: 3, name: 'Pizza Delivery', price: 15, category: 'Food', image: '🍕' },
    { id: 4, name: 'Burger Combo', price: 12, category: 'Food', image: '🍔' },
    { id: 5, name: 'Cleaning Service', price: 50, category: 'Services', image: '🧹' },
    { id: 6, name: 'Laundry Service', price: 30, category: 'Services', image: '👕' }
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {userProfile?.name || 'User'} 👋</Text>
          <Text style={styles.subtitle}>Welcome to DeliverHub</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#999"
          />
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categories}>
            <TouchableOpacity style={styles.categoryBtn}>
              <Text style={styles.categoryIcon}>📱</Text>
              <Text style={styles.categoryLabel}>Electronics</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryBtn}>
              <Text style={styles.categoryIcon}>🍕</Text>
              <Text style={styles.categoryLabel}>Food</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryBtn}>
              <Text style={styles.categoryIcon}>🧹</Text>
              <Text style={styles.categoryLabel}>Services</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Products</Text>
          {products.map(product => (
            <TouchableOpacity
              key={product.id}
              style={styles.productCard}
              onPress={() => navigation.navigate('ProductDetail', { product })}
            >
              <Text style={styles.productImage}>{product.image}</Text>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productCategory}>{product.category}</Text>
              </View>
              <Text style={styles.productPrice}>${product.price}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Orders')}>
          <Text style={styles.navIcon}>📦</Text>
          <Text style={styles.navLabel}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navLabel}>Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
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
    padding: 20,
    paddingTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF'
  },
  subtitle: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
    marginTop: 4
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6
  },
  logoutText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 12
  },
  content: {
    flex: 1,
    paddingBottom: 70
  },
  searchContainer: {
    padding: 15
  },
  searchInput: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#DDD'
  },
  section: {
    paddingHorizontal: 15,
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12
  },
  categories: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  categoryBtn: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2
  },
  categoryIcon: {
    fontSize: 30,
    marginBottom: 5
  },
  categoryLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center'
  },
  productCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1
  },
  productImage: {
    fontSize: 40,
    marginRight: 12
  },
  productInfo: {
    flex: 1
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333'
  },
  productCategory: {
    fontSize: 12,
    color: '#999',
    marginTop: 4
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B00'
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingVertical: 8,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'space-around',
    paddingBottom: 15
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 4
  },
  navLabel: {
    fontSize: 12,
    color: '#666'
  }
});

export default HomeScreen;
