import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';
import Logo from '../components/Logo';
import { colors } from '../theme/colors';

const GENDERS = ['Male', 'Female', 'Other'];

const ProfileSetupScreen = ({ route, navigation }) => {
  const { mobile } = route.params || {};
  const [name, setName] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');

  // Auto-format dob as dd/mm/yyyy
  const handleDobChange = (text) => {
    const digits = text.replace(/[^0-9]/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    setDob(formatted);
  };

  const isValid =
    (anonymous || name.trim().length > 0) &&
    dob.length === 10 &&
    gender !== '';

  const handleSubmit = () => {
    if (!anonymous && name.trim().length === 0) {
      Alert.alert('Missing Name', 'Please enter your name or check anonymous');
      return;
    }
    if (dob.length !== 10) {
      Alert.alert('Invalid DOB', 'Please enter a valid date (dd/mm/yyyy)');
      return;
    }
    if (gender === '') {
      Alert.alert('Select Gender', 'Please select your gender');
      return;
    }
    navigation.replace('Home', {
      mobile,
      name: anonymous ? 'Anonymous' : name.trim(),
      dob,
      gender,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.content}>
        <Logo />
        <Text style={styles.title}>Let's get you ready!</Text>
        <Text style={styles.subtitle}>Help us personalize your experience</Text>

        {/* Name */}
        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={[styles.input, anonymous && styles.inputDisabled]}
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          placeholderTextColor="#9CA3AF"
          editable={!anonymous}
        />

        <TouchableOpacity
          style={styles.checkRow}
          onPress={() => setAnonymous(!anonymous)}
          activeOpacity={0.7}
        >
          <View style={[styles.checkbox, anonymous && styles.checkboxChecked]}>
            {anonymous && <Text style={styles.checkMark}>✓</Text>}
          </View>
          <Text style={styles.checkLabel}>Keep me anonymous</Text>
        </TouchableOpacity>

        {/* DOB */}
        <Text style={styles.label}>Date of Birth</Text>
        <TextInput
          style={styles.input}
          value={dob}
          onChangeText={handleDobChange}
          placeholder="dd/mm/yyyy"
          placeholderTextColor="#9CA3AF"
          keyboardType="number-pad"
          maxLength={10}
        />

        {/* Gender */}
        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderRow}>
          {GENDERS.map((g) => {
            const selected = gender === g;
            return (
              <TouchableOpacity
                key={g}
                style={[styles.genderBtn, selected && styles.genderBtnActive]}
                onPress={() => setGender(g)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.genderText,
                    selected && styles.genderTextActive,
                  ]}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      </TouchableWithoutFeedback>

      <View style={styles.footer}>
        <PrimaryButton
          title="UpBeat Me"
          onPress={handleSubmit}
          disabled={!isValid}
        />
        <Text style={styles.note}>
          Your information is safe and secure with us
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 },
  content: { flex: 1, paddingTop: 20 },
  title: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.subText,
    marginBottom: 28,
  },
  label: { fontSize: 15, color: colors.text, marginBottom: 8, marginTop: 16 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 16,
    color: colors.text,
  },
  inputDisabled: { backgroundColor: colors.inputBg, color: colors.subText },
  checkRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: colors.text,
  },
  checkMark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  checkLabel: { fontSize: 15, color: colors.subText },
  genderRow: { flexDirection: 'row', gap: 12 },
  genderBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  genderBtnActive: {
    borderColor: colors.primary,
    backgroundColor: '#EAF4FB',
  },
  genderText: { fontSize: 15, color: colors.subText },
  genderTextActive: { color: colors.primary, fontWeight: '600' },
  footer: { paddingBottom: 16 },
  note: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.subText,
    marginTop: 12,
  },
});

export default ProfileSetupScreen;
