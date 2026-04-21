import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const ROW1 = [
  { label: 'Happy', emoji: '🥰' },
  { label: 'Confused', emoji: '🥴' },
  { label: 'Stressed', emoji: '😰' },
];

const ROW2 = [
  { label: 'Angry', emoji: '😡' },
  { label: 'Sad', emoji: '😢' },
  { label: 'Neutral', emoji: '😐' },
  { label: 'More', emoji: '➕' },
];

const MoodChips = () => {
  const [selected, setSelected] = useState('Happy');

  const renderChip = (m) => {
    const active = selected === m.label;
    return (
      <TouchableOpacity
        key={m.label}
        style={[styles.chip, active && styles.chipActive]}
        onPress={() => setSelected(m.label)}
      >
        <Text style={styles.emoji}>{m.emoji}</Text>
        <Text style={[styles.label, active && styles.labelActive]}>{m.label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>{ROW1.map(renderChip)}</View>
      <View style={styles.row}>{ROW2.map(renderChip)}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, paddingVertical: 4, gap: 10 },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    gap: 5,
  },
  chipActive: { borderColor: colors.primary, backgroundColor: '#EBF5FD' },
  emoji: { fontSize: 14 },
  label: { fontSize: 14, color: '#394347', fontFamily: 'Inter_400Regular', letterSpacing: 0 },
  labelActive: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
});

export default MoodChips;
