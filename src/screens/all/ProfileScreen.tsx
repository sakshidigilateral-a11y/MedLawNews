import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { State, City } from 'country-state-city';

const { height, width } = Dimensions.get('window');
const AUTH_KEY = '@medlawnews_auth';
const PROFILE_KEY = '@medlawnews_profile';

type RootNav = NativeStackNavigationProp<RootStackParamList>;

const ALL_STATES = State.getStatesOfCountry('IN').map(s => ({
  label: s.name,
  isoCode: s.isoCode,
}));

function InputRow({
  icon, value, onChangeText, placeholder, keyboardType = 'default',
}: {
  icon: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  keyboardType?: any;
}) {
  return (
    <View style={styles.inputBox}>
      <Icon name={icon} size={22} color="#777" />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#999"
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );
}

export default function ProfileScreen() {

  const navigation = useNavigation<RootNav>();

  const [loading, setLoading]                     = useState(true);
  const [name, setName]                           = useState('');
  const [email, setEmail]                         = useState('');
  const [city, setCity]                           = useState('');
  const [state, setState]                         = useState('');
  const [selectedStateCode, setSelectedStateCode] = useState('');
  const [cityList, setCityList]                   = useState<string[]>([]);
  const [phone, setPhone]                         = useState('');
  const [designation, setDesignation]             = useState('');
  const [speciality, setSpeciality]               = useState('');
  const [employeeCode, setEmployeeCode]           = useState('');
  const [headquarters, setHeadquarters]           = useState('');
  const [mciNumber, setMciNumber]                 = useState('');
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown]   = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const authRaw = await AsyncStorage.getItem(AUTH_KEY);
        if (authRaw) {
          const authData = JSON.parse(authRaw);
          if (authData.email) setEmail(authData.email);
        }
        const profileRaw = await AsyncStorage.getItem(PROFILE_KEY);
        if (profileRaw) {
          const p = JSON.parse(profileRaw);
          if (p.name)              setName(p.name);
          if (p.city)              setCity(p.city);
          if (p.state)             setState(p.state);
          if (p.phone)             setPhone(p.phone);
          if (p.designation)       setDesignation(p.designation);
          if (p.speciality)        setSpeciality(p.speciality);
          if (p.employeeCode)      setEmployeeCode(p.employeeCode);
          if (p.headquarters)      setHeadquarters(p.headquarters);
          if (p.mciNumber)         setMciNumber(p.mciNumber);
          if (p.selectedStateCode) {
            setSelectedStateCode(p.selectedStateCode);
            const cities = City.getCitiesOfState('IN', p.selectedStateCode).map(c => c.name);
            setCityList(cities);
          }
        }
      } catch (_) {}
      setLoading(false);
    })();
  }, []);

  const initials = name
    ? name.charAt(0).toLowerCase()
    : email
    ? email.charAt(0).toLowerCase()
    : '?';

  const handleStateSelect = (stateName: string, isoCode: string) => {
    setState(stateName);
    setSelectedStateCode(isoCode);
    setShowStateDropdown(false);
    setCity(''); // reset city when state changes
    const cities = City.getCitiesOfState('IN', isoCode).map(c => c.name);
    setCityList(cities);
  };

  const handleCitySelect = (cityName: string) => {
    setCity(cityName);
    setShowCityDropdown(false);
  };

  const handleUpdate = async () => {
    try {
      await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify({
        name, city, state, selectedStateCode, phone,
        designation, speciality, employeeCode, headquarters, mciNumber,
      }));
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (_) {
      Alert.alert('Error', 'Could not save profile. Please try again.');
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.multiRemove([AUTH_KEY, PROFILE_KEY]);
          navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert('Delete Account', 'This will permanently delete your account. Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.multiRemove([AUTH_KEY, PROFILE_KEY]);
          navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
        },
      },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {loading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      ) : (
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Avatar */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
              <TouchableOpacity style={styles.editBadge}>
                <Icon name="edit" size={14} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.username}>{name || email || 'User'}</Text>
          </View>

          <InputRow icon="person" value={name} onChangeText={setName} placeholder="Full Name" />
          <InputRow icon="email"  value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />

          <TouchableOpacity
            style={styles.inputBox}
            onPress={() => { setShowStateDropdown(!showStateDropdown); setShowCityDropdown(false); }}
            activeOpacity={0.8}
          >
            <Icon name="map" size={22} color="#777" />
            <Text style={[styles.dropdownText, !state && { color: '#999' }]}>
              {state || 'Select State'}
            </Text>
            <Icon name={showStateDropdown ? 'expand-less' : 'expand-more'} size={22} color="#555" />
          </TouchableOpacity>

          {showStateDropdown && (
            <View style={styles.dropdown}>
              <ScrollView nestedScrollEnabled style={{ maxHeight: 200 }}>
                {ALL_STATES.map((s) => (
                  <TouchableOpacity
                    key={s.isoCode}
                    style={styles.dropdownItem}
                    onPress={() => handleStateSelect(s.label, s.isoCode)}
                  >
                    <Text style={[styles.dropdownItemText, s.label === state && styles.dropdownItemActive]}>
                      {s.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          <TouchableOpacity
            style={styles.inputBox}
            onPress={() => { setShowCityDropdown(!showCityDropdown); setShowStateDropdown(false); }}
            activeOpacity={0.8}
          >
            <Icon name="location-city" size={22} color="#777" />
            <Text style={[styles.dropdownText, !city && { color: '#999' }]}>
              {city || (selectedStateCode ? 'Select City' : 'Select State first')}
            </Text>
            <Icon name={showCityDropdown ? 'expand-less' : 'expand-more'} size={22} color="#555" />
          </TouchableOpacity>

          {showCityDropdown && cityList.length > 0 && (
            <View style={styles.dropdown}>
              <ScrollView nestedScrollEnabled style={{ maxHeight: 200 }}>
                {cityList.map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={styles.dropdownItem}
                    onPress={() => handleCitySelect(c)}
                  >
                    <Text style={[styles.dropdownItemText, c === city && styles.dropdownItemActive]}>
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          <InputRow icon="phone"          value={phone}        onChangeText={setPhone}        placeholder="Phone Number"           keyboardType="phone-pad" />
          <InputRow icon="badge"          value={designation}  onChangeText={setDesignation}  placeholder="Designation (optional)" />
          <InputRow icon="local-hospital" value={speciality}   onChangeText={setSpeciality}   placeholder="Speciality (optional)" />
          <InputRow icon="local-hospital" value={employeeCode} onChangeText={setEmployeeCode} placeholder="Employee Code" />
          <InputRow icon="local-hospital" value={headquarters} onChangeText={setHeadquarters} placeholder="Headquarters" />
          <InputRow icon="verified-user"  value={mciNumber}    onChangeText={setMciNumber}    placeholder="MCI Register Number (optional)" />
          <Text style={styles.mciHint}>Enter the MCI Number to be marked as Verified</Text>

          <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
            <Text style={styles.updateText}>Update Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.outlineBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.outlineBtn} onPress={handleDeleteAccount}>
            <Text style={styles.deleteText}>Delete Account</Text>
          </TouchableOpacity>

          <View style={{ height: 30 }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: {
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.04,
  },
  avatarSection: { alignItems: 'center', marginBottom: height * 0.03 },
  avatarWrapper: { position: 'relative', marginBottom: 10 },
  avatar: {
    width: width * 0.28,
    height: width * 0.28,
    borderRadius: width * 0.14,
    backgroundColor: '#B0B0B0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { fontSize: width * 0.14, color: '#fff', fontWeight: '300' },
  editBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: '#333',
    borderRadius: 14,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  username: { fontSize: width * 0.055, fontWeight: '600', color: '#111', marginTop: 6 },
  inputBox: {
    width: '100%',
    backgroundColor: '#EFEFEF',
    borderRadius: 30,
    paddingHorizontal: 18,
    paddingVertical: height * 0.016,
    marginTop: height * 0.012,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: { flex: 1, marginLeft: 12, color: '#111', fontSize: width * 0.038 },
  dropdownText: { flex: 1, marginLeft: 12, color: '#111', fontSize: width * 0.038 },
  dropdown: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemText: { fontSize: width * 0.038, color: '#333' },
  dropdownItemActive: { color: '#000', fontWeight: '700' },
  mciHint: {
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginTop: 6,
    color: '#4A90D9',
    fontSize: width * 0.033,
  },
  updateBtn: {
    width: '100%',
    backgroundColor: '#111',
    borderRadius: 30,
    paddingVertical: height * 0.018,
    alignItems: 'center',
    marginTop: height * 0.035,
  },
  updateText: { color: '#fff', fontSize: width * 0.045, fontWeight: '600' },
  outlineBtn: {
    width: '100%',
    backgroundColor: '#EFEFEF',
    borderRadius: 30,
    paddingVertical: height * 0.018,
    alignItems: 'center',
    marginTop: height * 0.015,
  },
  logoutText: { color: '#E53935', fontSize: width * 0.042, fontWeight: '500' },
  deleteText: { color: '#E53935', fontSize: width * 0.042, fontWeight: '500' },
});