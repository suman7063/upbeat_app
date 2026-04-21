import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const TYPES = [
  { key: 'call', label: 'Call', icon: 'call' },
  { key: 'video', label: 'Video', icon: 'videocam' },
];

const SessionType = ({ value, onChange }) => (
  <>
    <Text style={styles.heading}>Please select type of session</Text>
    <View style={styles.row}>
      {TYPES.map((t) => {
        const active = value === t.key;
        return (
          <TouchableOpacity
            key={t.key}
            style={[styles.btn, active && styles.btnActive]}
            onPress={() => onChange(t.key)}
          >
            <Ionicons name={t.icon} size={26} color={active ? colors.primary : colors.text} />
            <Text style={[styles.label, active && { color: colors.primary }]}>{t.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  </>
);

const styles = StyleSheet.create({
  heading: {
    fontSize: 17,
    fontFamily: 'Inter_700Bold',
    color: colors.text,
    marginHorizontal: 16,
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#E4F5FF',
    borderRadius: 16,
    padding: 8,
  },
  btn: {
    flex: 1,
    height: 80,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 10,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnActive: { borderColor: colors.primary, backgroundColor: '#fff' },
  label: { fontSize: 13, color: colors.text, marginTop: 4, fontFamily: 'Inter_400Regular' },
});

export default SessionType;
