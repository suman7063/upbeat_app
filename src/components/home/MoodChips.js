import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const MOODS = [
  { label: 'Happy', emoji: '🥰' },
  { label: 'Confused', emoji: '🥴' },
  { label: 'Stressed', emoji: '😰' },
  { label: 'Sad', emoji: '😢' },
];

const MoodChips = () => {
  const [selected, setSelected] = useState('Happy');

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {MOODS.map((m) => {
        const active = selected === m.label;
        return (
          <TouchableOpacity
            key={m.label}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => setSelected(m.label)}
          >
            <Text style={styles.emoji}>{m.emoji}</Text>
            <Text style={styles.label}>{m.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: { paddingHorizontal: 16, paddingVertical: 12, gap: 10 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  chipActive: { borderColor: colors.primary },
  emoji: { fontSize: 18, marginRight: 6 },
  label: { fontSize: 14, color: colors.text },
});

export default MoodChips;
