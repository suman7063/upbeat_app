import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const DURATIONS = [
  { mins: 20, price: 551, original: 580, off: 5 },
  { mins: 30, price: 800, original: 870, off: 8 },
  { mins: 45, price: 1148, original: 1305, off: 12 },
  { mins: 60, price: 1462, original: 1740, off: 16 },
  { mins: 90, price: 2036, original: 2610, off: 22 },
];

const SessionDuration = ({ value, onChange }) => (
  <>
    <Text style={styles.heading}>Session duration</Text>
    <View style={styles.wrap}>
      {DURATIONS.map((d) => {
        const active = value === d.mins;
        return (
          <TouchableOpacity
            key={d.mins}
            style={[styles.box, active && styles.boxActive]}
            onPress={() => onChange(d.mins)}
          >
            <Text style={styles.title}>{d.mins} Mins @₹{d.price}</Text>
            <View style={styles.row}>
              <Text style={styles.original}>₹{d.original}</Text>
              <View style={styles.offBadge}>
                <Text style={styles.offText}>{d.off}% off</Text>
              </View>
            </View>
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
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 12,
  },
  box: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: '#F3F4F6',
    width: '31%',
    alignItems: 'center',
  },
  boxActive: { borderColor: colors.primary, backgroundColor: '#EAF4FB' },
  title: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 6 },
  original: { fontSize: 11, color: colors.subText, textDecorationLine: 'line-through' },
  offBadge: {
    backgroundColor: '#EAF4EC',
    borderWidth: 0.5,
    borderColor: '#28C940',
    borderRadius: 8,
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 6,
    paddingRight: 6,
    gap: 10,
  },
  offText: { fontSize: 10, color: '#16A34A', fontFamily: 'Inter_600SemiBold' },
});

export default SessionDuration;
