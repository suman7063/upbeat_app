import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const CATEGORIES = [
  'All', 'Relationship', 'Stress/Anxiety', 'Sexual wellness',
  'Career', 'Business advice', 'Loneliness', 'Work',
];

const CategoryChips = () => {
  const [selected, setSelected] = useState('All');

  return (
    <>
      <Text style={styles.heading}>What do you want to consult about?</Text>
      <View style={styles.wrap}>
        {CATEGORIES.map((c) => {
          const active = selected === c;
          return (
            <TouchableOpacity
              key={c}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setSelected(c)}
            >
              <Text style={[styles.text, active && styles.textActive]}>{c}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  heading: {
    fontSize: 17,
    fontFamily: 'Inter_700Bold',
    color: colors.text,
    marginHorizontal: 16,
    marginTop: 20,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
  },
  chipActive: { borderColor: colors.primary, backgroundColor: '#EAF4FB' },
  text: { fontSize: 13, color: colors.subText },
  textActive: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },
});

export default CategoryChips;
