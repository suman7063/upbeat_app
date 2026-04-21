import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';
import Logo from '../components/Logo';
import MobileInput from '../components/login/MobileInput';
import SocialLogin from '../components/login/SocialLogin';
import TermsFooter from '../components/login/TermsFooter';
import { typography } from '../theme/typography';

const LoginScreen = ({ navigation }) => {
  const [mobile, setMobile] = useState('');

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit number');
      return;
    }
    navigation.navigate('Otp', { mobile });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.content}>
          <Logo />
          <Text style={styles.title}>Welcome to UpBeat</Text>
          <Text style={styles.subtitle}>The friend you never had!</Text>

          <MobileInput value={mobile} onChange={setMobile} />

          <PrimaryButton title="Send OTP" onPress={handleSendOtp} />

          <SocialLogin />
        </View>
      </TouchableWithoutFeedback>

      <TermsFooter />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 },
  content: { flex: 1, paddingTop: 20 },
  title: { ...typography.screenTitle },
  subtitle: { ...typography.screenSubtitle, marginBottom: 24,marginTop: 4 },
});

export default LoginScreen;
