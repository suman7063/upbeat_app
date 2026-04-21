import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const HomeHeader = () => (
  <View style={styles.header}>
    <View style={styles.left}>
      <Image
        source={require('../../../assets/logo/logo.jpeg')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.brand}>Upbeat</Text>
    </View>
    <View style={styles.icons}>
      <View style={styles.bellWrap}>
        <Ionicons name="notifications-outline" size={24} color={colors.text} />
        <View style={styles.dot} />
      </View>
      <Ionicons name="stats-chart" size={24} color={colors.text} style={{ marginLeft: 16 }} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  left: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 36, height: 36, marginRight: 6 },
  brand: { fontSize: typography.screenTitle.fontSize, fontFamily: typography.screenTitle.fontFamily, color: colors.text },
  icons: { flexDirection: 'row', alignItems: 'center' },
  bellWrap: { position: 'relative' },
  dot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
  },
});

export default HomeHeader;
