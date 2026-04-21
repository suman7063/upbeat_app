import React, { forwardRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const OtpInput = forwardRef(({ value, onChange, mobile, timer, onResend }, ref) => {
  const [focused, setFocused] = useState(false);
  return (
  <>
    <Text style={styles.label}>Enter OTP</Text>
    <TextInput
      ref={ref}
      style={[styles.input, focused && styles.focused]}
      value={value}
      onChangeText={(t) => onChange(t.replace(/[^0-9]/g, ''))}
      keyboardType="number-pad"
      maxLength={6}
      placeholder="1 2 3 4 5 6"
      placeholderTextColor="#9CA3AF"
      autoFocus
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
    <View style={styles.row}>
      <Text style={styles.info}>OTP sent to +91 {mobile}</Text>
      <TouchableOpacity onPress={onResend} disabled={timer > 0}>
        <Text style={[styles.info, timer === 0 && styles.resend]}>
          {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
        </Text>
      </TouchableOpacity>
    </View>
  </>
  );
});

const styles = StyleSheet.create({
  label: { ...typography.label},
  input: {
    ...typography.inputField,
    flex: 0,
    textAlign: 'center',
    letterSpacing: 12,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  info: { fontSize: 13, color: colors.subText },
  resend: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
  focused: { borderColor: '#00A1E5' },
});

export default OtpInput;
