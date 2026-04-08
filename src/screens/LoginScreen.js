import React, { useState, useEffect, useRef } from 'react';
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
import OtpInput from '../components/login/OtpInput';
import SocialLogin from '../components/login/SocialLogin';
import TermsFooter from '../components/login/TermsFooter';
import { colors } from '../theme/colors';

const RESEND_SECONDS = 15;

const LoginScreen = ({ navigation }) => {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(RESEND_SECONDS);
  const otpRef = useRef(null);

  useEffect(() => {
    if (!otpSent || timer <= 0) return;
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [otpSent, timer]);

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit number');
      return;
    }
    setOtpSent(true);
    setTimer(RESEND_SECONDS);
    setTimeout(() => otpRef.current?.focus(), 100);
  };

  const handleResend = () => {
    if (timer > 0) return;
    setOtp('');
    setTimer(RESEND_SECONDS);
    Alert.alert('OTP Resent', 'A new OTP has been sent.');
  };

  const handleVerify = () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the 6-digit OTP');
      return;
    }
    navigation.replace('ProfileSetup', { mobile });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.content}>
          <Logo />
          <Text style={styles.title}>Welcome to UpBeat</Text>
          <Text style={styles.subtitle}>The friend you never had!</Text>

          <MobileInput value={mobile} onChange={setMobile} editable={!otpSent} />

          {otpSent && (
            <OtpInput
              ref={otpRef}
              value={otp}
              onChange={setOtp}
              mobile={mobile}
              timer={timer}
              onResend={handleResend}
            />
          )}

          <PrimaryButton
            title={otpSent ? 'Verify & Continue' : 'Send OTP'}
            onPress={otpSent ? handleVerify : handleSendOtp}
          />

          {!otpSent && <SocialLogin />}
        </View>
      </TouchableWithoutFeedback>

      <TermsFooter />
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
    marginBottom: 32,
  },
});

export default LoginScreen;
