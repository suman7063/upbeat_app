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
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#394347',
    letterSpacing: 0,
    marginHorizontal: 16,
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 16,
    marginTop: 12,
  },
  btn: {
    height: 58,
    borderWidth: 1,
    borderColor: '#EAECF0',
    borderRadius: 8,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 20,
    paddingRight: 20,
    gap: 2,
  },
  btnActive: { borderColor: '#00A1E5', backgroundColor: '#E6F6FC' },
  label: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0, textAlign: 'center' },
});

export default SessionType;
