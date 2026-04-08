import React, { forwardRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const OtpInput = forwardRef(({ value, onChange, mobile, timer, onResend }, ref) => (
  <>
    <Text style={styles.label}>Enter OTP</Text>
    <TextInput
      ref={ref}
      style={styles.input}
      value={value}
      onChangeText={(t) => onChange(t.replace(/[^0-9]/g, ''))}
      keyboardType="number-pad"
      maxLength={6}
      placeholder="1 2 3 4 5 6"
      placeholderTextColor="#9CA3AF"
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
));

const styles = StyleSheet.create({
  label: { fontSize: 15, color: colors.text, marginBottom: 8, marginTop: 20 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 14,
    fontSize: 20,
    textAlign: 'center',
    letterSpacing: 12,
    color: colors.text,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  info: { fontSize: 13, color: colors.subText },
  resend: { color: colors.primary, fontWeight: '600' },
});

export default OtpInput;
