import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const MobileInput = ({ value, onChange, editable = true }) => {
  const [focused, setFocused] = useState(false);
  return (
  <>
    <Text style={styles.label}>Mobile Number</Text>
    <View style={styles.row}>
      <View style={[styles.codeBox, focused && styles.focused]}>
        <Text style={styles.codeText}>+91</Text>
      </View>
      <TextInput
        style={[styles.input, focused && styles.focused]}
        value={value}
        onChangeText={(t) => onChange(t.replace(/[^0-9]/g, ''))}
        placeholder="9876543210"
        placeholderTextColor="#9CA3AF"
        keyboardType="number-pad"
        maxLength={10}
        editable={editable}
        autoFocus
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </View>
  </>
  );
};

const styles = StyleSheet.create({
  label: { ...typography.label },
  row: { flexDirection: 'row', gap: 10 },
  codeBox: {
    backgroundColor: colors.inputBg,
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  codeText: { fontSize: 16, color: colors.text },
  input: { ...typography.inputField },
  focused: { borderColor: '#00A1E5' },
});

export default MobileInput;
