import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Dimensions,
  Image,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AuthImages } from '../../assets';
import { useNavigation } from '@react-navigation/native';
import { BASE_URL } from '../../api/config';

const { height, width } = Dimensions.get('window');

export default function SignupScreen() {
  const navigation = useNavigation<any>();

  const [secure, setSecure] = useState(true);
  const [checked, setChecked] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [designation, setDesignation] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [mciNumber, setMciNumber] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password || !phone || !city) {
      Alert.alert('Please fill all required fields');
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/auth/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json();

      if (data.success) {
        navigation.navigate('OtpScreen', {
          name,
          email,
          password,
          phone,
          city,
          state: 'Maharashtra',
          designation,
          speciality,
          mci_number: mciNumber,
          is_company_employee: checked
        });
      } else {
        Alert.alert('Failed to send OTP');
      }

    } catch (e) {
      Alert.alert('Server error');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.container}>
            <Image source={AuthImages.logo} style={styles.logo} />
            <Text style={styles.title1}>MEDLAWNEWS</Text>
            <Text style={styles.title}>Signup</Text>

            <View style={styles.inputBox}>
              <Icon name="person" size={22} color="#777" />
              <TextInput
                placeholder="Name"
                style={styles.input}
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="email" size={22} color="#777" />
              <TextInput
                placeholder="Email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="lock" size={22} color="#777" />
              <TextInput
                placeholder="Password"
                secureTextEntry={secure}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setSecure(!secure)}>
                <Icon
                  name={secure ? 'visibility-off' : 'visibility'}
                  size={22}
                  color="#777"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.inputBox}>
              <Icon name="location-city" size={22} color="#777" />
              <TextInput
                placeholder="City"
                style={styles.input}
                value={city}
                onChangeText={setCity}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="phone" size={22} color="#777" />
              <TextInput
                placeholder="Phone Number"
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="badge" size={22} color="#777" />
              <TextInput
                placeholder="Designation (optional)"
                style={styles.input}
                value={designation}
                onChangeText={setDesignation}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="medical-services" size={22} color="#777" />
              <TextInput
                placeholder="Speciality (optional)"
                style={styles.input}
                value={speciality}
                onChangeText={setSpeciality}
              />
            </View>

            <View style={styles.inputBox}>
              <Icon name="credit-card" size={22} color="#777" />
              <TextInput
                placeholder="MCI Register Number (optional)"
                style={styles.input}
                value={mciNumber}
                onChangeText={setMciNumber}
              />
            </View>

            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setChecked(!checked)}
            >
              <Icon
                name={checked ? 'check-box' : 'check-box-outline-blank'}
                size={24}
                color="#444"
              />
              <Text style={{ marginLeft: 10 }}>Signing in as Company Employee</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.signupBtn} onPress={handleSignup}>
              <Text style={styles.signupText}>Signup</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: height * 0.05,
    backgroundColor: '#F2F2F2',
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
    resizeMode: 'contain',
    marginBottom: height * 0.02,
  },
  title1: {
    fontSize: width * 0.04,
    fontWeight: '600',
    marginBottom: height * 0.01,
  },
  title: {
    fontSize: width * 0.08,
    fontWeight: 'bold',
    marginBottom: height * 0.03,
  },
  inputBox: {
    width: '85%',
    backgroundColor: '#E5E5E5',
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: height * 0.01,
    marginTop: height * 0.015,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    marginLeft: 10,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: height * 0.03,
    width: '85%',
  },
  signupBtn: {
    width: '85%',
    backgroundColor: '#000',
    paddingVertical: height * 0.02,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: height * 0.04,
    marginBottom: height * 0.05,
  },
  signupText: {
    color: '#fff',
    fontSize: width * 0.045,
  },
});