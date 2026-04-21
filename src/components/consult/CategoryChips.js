import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const ROW1 = ['All', 'Relationship', 'Stress/Anxiety', 'Sexual wellness'];
const ROW2 = ['Career', 'Business advice', 'Loneliness', 'Work'];

const CategoryChips = () => {
  const [selected, setSelected] = useState('All');

  const renderChip = (c) => {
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
  };

  return (
    <>
      <Text style={styles.heading}>What do you want to consult about?</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.wrap}
        style={{ marginBottom: 12 }}
      >
        <View style={styles.col}>
          <View style={styles.row}>{ROW1.map(renderChip)}</View>
          <View style={styles.row}>{ROW2.map(renderChip)}</View>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  heading: {
    fontSize: 17,
    fontFamily: 'Inter_700Bold',
    color: colors.text,
    marginHorizontal: 16,
    marginTop: 24,
  },
  wrap: {
    paddingHorizontal: 16,
    marginTop: 4,
  },
  col: { gap: 8 },
  row: { flexDirection: 'row', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 12,
    paddingRight: 12,
    backgroundColor: '#fff',
    gap: 4,
  },
  chipActive: { borderColor: '#00A1E5', backgroundColor: '#E6F6FC' },
  text: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0 },
  textActive: { color: '#00A1E5', fontFamily: 'Inter_400Regular' },
});

export default CategoryChips;
