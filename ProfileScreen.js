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

const ProfileScreen = ({ navigation }) => {
  const { user, userProfile, updateUserProfile } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(userProfile?.name || '');
  const [phone, setPhone] = useState(userProfile?.phone || '');
  const [address, setAddress] = useState(userProfile?.address || '');
  const [city, setCity] = useState(userProfile?.city || '');
  const [zipCode, setZipCode] = useState(userProfile?.zipCode || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateUserProfile({
        name,
        phone,
        address,
        city,
        zipCode
      });
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👤 My Profile</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Profile Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userProfile?.name?.charAt(0).toUpperCase() || 'U'}
            </Text>
          </View>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        {/* Account Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Account Information</Text>
            {!isEditing && (
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Text style={styles.editBtn}>Edit</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.infoGroup}>
            <Text style={styles.label}>Full Name</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
            ) : (
              <Text style={styles.value}>{name || 'Not set'}</Text>
            )}
          </View>

          <View style={styles.infoGroup}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>

          <View style={styles.infoGroup}>
            <Text style={styles.label}>Phone</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.value}>{phone || 'Not set'}</Text>
            )}
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>

          <View style={styles.infoGroup}>
            <Text style={styles.label}>Street Address</Text>
            {isEditing ? (
              <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
              />
            ) : (
              <Text style={styles.value}>{address || 'Not set'}</Text>
            )}
          </View>

          <View style={styles.row}>
            <View style={[styles.infoGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>City</Text>
              {isEditing ? (
                <TextInput
                  style={styles.input}
                  value={city}
                  onChangeText={setCity}
                />
              ) : (
                <Text style={styles.value}>{city || 'Not set'}</Text>
              )}
            </View>

            <View style={[styles.infoGroup, { flex: 1 }]}>
              <Text style={styles.label}>Zip Code</Text>
              {isEditing ? (
                <TextInput
                  style={styles.input}
                  value={zipCode}
                  onChangeText={setZipCode}
                />
              ) : (
                <Text style={styles.value}>{zipCode || 'Not set'}</Text>
              )}
            </View>
          </View>
        </View>

        {/* Other Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Notifications</Text>
            <Text style={styles.settingValue}>Enabled</Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Language</Text>
            <Text style={styles.settingValue}>English</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.dangerBtn}>
            <Text style={styles.dangerBtnText}>Change Password</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dangerBtn}>
            <Text style={styles.dangerBtnText}>Delete Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {isEditing && (
        <View style={styles.bottomActions}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => {
              setIsEditing(false);
              setName(userProfile?.name || '');
              setPhone(userProfile?.phone || '');
              setAddress(userProfile?.address || '');
              setCity(userProfile?.city || '');
              setZipCode(userProfile?.zipCode || '');
            }}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.saveBtn, loading && styles.btnDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveBtnText}>
              {loading ? 'Saving...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>
        </View>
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
  content: {
    flex: 1,
    paddingBottom: 80
  },
  avatarContainer: {
    alignItems: 'center',
    paddingVertical: 20
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFF'
  },
  email: {
    fontSize: 14,
    color: '#666'
  },
  section: {
    backgroundColor: '#FFF',
    marginHorizontal: 12,
    marginVertical: 8,
    padding: 16,
    borderRadius: 8
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333'
  },
  editBtn: {
    color: '#FF6B00',
    fontWeight: '600',
    fontSize: 14
  },
  infoGroup: {
    marginBottom: 12
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 4
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500'
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#F9F9F9',
    fontSize: 16
  },
  row: {
    flexDirection: 'row'
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE'
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500'
  },
  settingValue: {
    fontSize: 14,
    color: '#666'
  },
  dangerBtn: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#DDD'
  },
  dangerBtnText: {
    color: '#D32F2F',
    fontWeight: '600',
    fontSize: 14
  },
  bottomActions: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#DDD'
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingVertical: 12,
    borderRadius: 6,
    marginRight: 10,
    alignItems: 'center'
  },
  cancelBtnText: {
    color: '#666',
    fontWeight: '600'
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#FF6B00',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  btnDisabled: {
    opacity: 0.6
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: 'bold'
  }
});

export default ProfileScreen;
