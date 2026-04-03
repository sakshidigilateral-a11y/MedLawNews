import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthImages } from '../../assets';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../../navigation/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { BASE_URL } from '../../api/config';


type RootNav = NativeStackNavigationProp<RootStackParamList>;
const { height, width } = Dimensions.get('window');
const AUTH_KEY = '@medlawnews_auth';

export default function LoginScreen() {
  const [email, setEmail]   = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(true);

  type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;
  const rootNavigation = useNavigation<RootNav>();
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(AUTH_KEY);
        if (saved) {
          rootNavigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
          return;
        }
      } catch (_) {}
      setLoading(false);
    })();
  }, []);

  const validate = () => {
    let valid = true;
    const newErrors = { email: '', password: '' };

    if (!email.trim()) {
      newErrors.email = 'Email is required';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSignIn = async () => {
  if (!validate()) return;

  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await response.json();

    if (data.success) {
      await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(data.user));
      await AsyncStorage.setItem('@medlawnews_profile', JSON.stringify(data.profile));

      rootNavigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } else {
      Alert.alert('Login Failed', data.message);
    }

  } catch (error) {
    Alert.alert('Error', 'Server error');
  }
};

  return (
    <View style={{ flex: 1, backgroundColor: '#F2F2F2' }}>
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      ) : (
        <>
          <View style={styles.logoSection}>
            <Image source={AuthImages.logo} style={styles.logo} />
            <Text style={styles.title}>MEDLAWNEWS</Text>
            <Text style={styles.signIn}>Sign in</Text>
          </View>

          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={0}
          >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
              <ScrollView
                contentContainerStyle={styles.formContainer}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                bounces={true}
              >
                <View style={[styles.inputBox, errors.email ? styles.inputError : null]}>
                  <Icon name="email" size={22} color="#777" />
                  <TextInput
                    placeholder="Email"
                    placeholderTextColor="#777"
                    value={email}
                    onChangeText={t => { setEmail(t); setErrors(e => ({ ...e, email: '' })); }}
                    style={styles.input}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

                <View style={[styles.inputBox, errors.password ? styles.inputError : null]}>
                  <Icon name="lock" size={22} color="#777" />
                  <TextInput
                    placeholder="Password"
                    placeholderTextColor="#777"
                    value={password}
                    onChangeText={t => { setPassword(t); setErrors(e => ({ ...e, password: '' })); }}
                    secureTextEntry={secure}
                    style={styles.input}
                  />
                  <TouchableOpacity onPress={() => setSecure(!secure)}>
                    <Icon name={secure ? 'visibility-off' : 'visibility'} size={22} color="#777" />
                  </TouchableOpacity>
                </View>
                {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

                <Text style={styles.forgot}>Forgot Password ?</Text>

                <TouchableOpacity style={styles.signInBtn} onPress={handleSignIn}>
                  <Text style={styles.signInText}>Sign in</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.googleBtn}>
                  <Text style={{ fontSize: width * 0.04 }}>Sign in with Google</Text>
                </TouchableOpacity>

                <View style={styles.signupRow}>
                  <Text>New user? </Text>
                  <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                    <Text style={styles.signup}>Sign Up</Text>
                  </TouchableOpacity>
                </View>

                <View style={{ height: height * 0.05 }} />
              </ScrollView>
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  logoSection: {
    alignItems: 'center',
    paddingTop: height * 0.07,
    paddingBottom: height * 0.02,
    backgroundColor: '#F2F2F2',
  },
  logo: {
    width: width * 0.4,
    height: width * 0.4,
    resizeMode: 'contain',
    marginBottom: height * 0.015,
  },
  title: {
    fontSize: width * 0.04,
    fontWeight: '600',
    marginBottom: height * 0.005,
  },
  signIn: {
    fontSize: width * 0.07,
    fontWeight: 'bold',
  },
  formContainer: {
    alignItems: 'center',
    paddingTop: height * 0.01,
    paddingBottom: height * 0.06,
  },
  inputBox: {
    width: '85%',
    backgroundColor: '#E5E5E5',
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: height * 0.015,
    marginTop: height * 0.015,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  inputError: {
    borderColor: '#e53935',
  },
  input: {
    flex: 1,
    marginLeft: 10,
    color: '#000',
  },
  errorText: {
    width: '85%',
    color: '#e53935',
    fontSize: width * 0.032,
    marginTop: 4,
    marginLeft: 10,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginRight: '10%',
    marginTop: height * 0.01,
    color: '#555',
  },
  signInBtn: {
    width: '85%',
    backgroundColor: '#000',
    paddingVertical: height * 0.018,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: height * 0.03,
  },
  signInText: {
    color: '#fff',
    fontSize: width * 0.045,
  },
  googleBtn: {
    width: '85%',
    backgroundColor: '#E5E5E5',
    paddingVertical: height * 0.018,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: height * 0.02,
  },
  signupRow: {
    flexDirection: 'row',
    marginTop: height * 0.02,
  },
  signup: {
    color: '#D4A017',
    fontWeight: 'bold',
  },
});