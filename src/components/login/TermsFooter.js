import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const TermsFooter = () => (
  <Text style={styles.terms}>
    By continuing, you agree to our{' '}
    <Text style={styles.link}>Terms & Conditions</Text>
    {'\n'}and <Text style={styles.link}>Privacy Policy</Text>
  </Text>
);

const styles = StyleSheet.create({
  terms: {
    textAlign: 'center',
    color: colors.subText,
    fontSize: 13,
    paddingBottom: 12,
    lineHeight: 20,
  },
  link: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
});

export default TermsFooter;
