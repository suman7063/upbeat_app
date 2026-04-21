import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const ITEMS = [
  { icon: 'shield-checkmark', color: colors.primary, label: 'Private &\nConfidential' },
  { icon: 'checkmark-circle', color: '#22C55E', label: 'Verified\nexperts' },
  { icon: 'trophy', color: '#F59E0B', label: 'Outcome\noriented' },
];

const TrustBar = () => (
  <View style={styles.wrap}>
    {ITEMS.map((it) => (
      <View key={it.label} style={styles.item}>
        <Ionicons name={it.icon} size={22} color={it.color} />
        <Text style={styles.label}>{it.label}</Text>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 32,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
  item: { alignItems: 'center', flex: 1 },
  label: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#667C85',
    letterSpacing: 0,
    textAlign: 'center',
    marginTop: 6,
  },
});

export default TrustBar;
