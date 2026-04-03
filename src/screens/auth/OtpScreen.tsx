import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from '../../api/config';

const { height, width } = Dimensions.get('window');

export default function OtpScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const {
    name,
    email,
    password,
    phone,
    city,
    state,
    designation,
    speciality,
    mci_number,
    is_company_employee
  } = route.params;

  const [otp, setOtp] = useState('');

  const verifyOtp = async () => {
    try {
      // Verify OTP
      const verifyRes = await fetch(`${BASE_URL}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });

      const verifyData = await verifyRes.json();

      if (!verifyData.success) {
        Alert.alert('Invalid OTP');
        return;
      }

      // Signup
      const signupRes = await fetch(`${BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          phone,
          city,
          state,
          designation,
          speciality,
          mci_number,
          is_company_employee
        })
      });

      const signupData = await signupRes.json();

      if (!signupData.success) {
        Alert.alert('Signup failed');
        return;
      }

      // Login automatically
      const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const loginData = await loginRes.json();

      if (loginData.success) {
        await AsyncStorage.setItem('@medlawnews_auth', JSON.stringify(loginData.user));
        await AsyncStorage.setItem('@medlawnews_profile', JSON.stringify(loginData.profile));

        navigation.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }]
        });
      } else {
        Alert.alert('Login failed');
      }

    } catch (error) {
      Alert.alert('Server error');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
      />

      <TouchableOpacity style={styles.button} onPress={verifyOtp}>
        <Text style={styles.buttonText}>Verify OTP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  title: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
    marginBottom: 30
  },
  input: {
    width: '80%',
    backgroundColor: '#eee',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20
  },
  button: {
    width: '80%',
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    fontSize: width * 0.045
  }
});