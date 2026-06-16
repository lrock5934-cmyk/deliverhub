import React from 'react';
import { View, Text } from 'react-native';

const SplashScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FF6B00' }}>
      <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#FFF' }}>📦 DeliverHub</Text>
      <Text style={{ fontSize: 14, color: '#FFF', marginTop: 10 }}>Order & Delivery App</Text>
    </View>
  );
};

export default SplashScreen;
