import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const SolutionBanner = () => (
  <View style={styles.banner}>
    <Text style={styles.emoji}>🎯</Text>
    <View style={{ flex: 1 }}>
      <Text style={styles.text}>
        Find outcome oriented solutions to your problems with UpBeat 🖼️
      </Text>
      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#E8F5E9',
    gap: 12,
  },
  emoji: { fontSize: 28 },
  text: { fontSize: 14, fontWeight: '700', color: '#2E7D32' },
  dots: { flexDirection: 'row', justifyContent: 'center', marginTop: 8, gap: 6 },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#A5D6A7',
  },
  dotActive: { backgroundColor: '#2E7D32' },
});

export default SolutionBanner;
