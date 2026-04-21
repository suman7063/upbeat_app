import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../components/PrimaryButton';
import Logo from '../components/Logo';
import OtpInput from '../components/login/OtpInput';
import TermsFooter from '../components/login/TermsFooter';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const RESEND_SECONDS = 15;

const OtpScreen = ({ route, navigation }) => {
  const { mobile } = route.params;
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(RESEND_SECONDS);
  const otpRef = useRef(null);

  useEffect(() => {
    setTimeout(() => otpRef.current?.focus(), 200);
  }, []);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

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
          <Text style={styles.title}>Verify your number</Text>
          <Text style={styles.subtitle}>Enter the 6-digit code sent to your phone</Text>

          <OtpInput
            ref={otpRef}
            value={otp}
            onChange={setOtp}
            mobile={mobile}
            timer={timer}
            onResend={handleResend}
          />
          <PrimaryButton title="Verify & Continue" onPress={handleVerify} />
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.changeRow}>
            <Text style={styles.changeText}>Change phone number</Text>
          </TouchableOpacity>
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
  subtitle: { ...typography.screenSubtitle, marginBottom: 32,marginTop: 4 },
  changeRow: { alignSelf: 'center', marginTop: 16 },
  changeText: { color: colors.primary, fontSize: 14, fontFamily: 'Inter_600SemiBold' },
});

export default OtpScreen;
