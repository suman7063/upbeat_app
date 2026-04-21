import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const ConsultHeader = () => (
  <View style={styles.header}>
    <View style={styles.left}>
      <Image
        source={require('../../../assets/logo/logo.jpeg')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Consult with experts</Text>
    </View>
    <Ionicons name="filter" size={22} color={colors.text} />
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
  logo: { width: 36, height: 36, marginRight: 8 },
  title: { fontSize: 20, fontFamily: 'Inter_500Medium', color: '#394347', letterSpacing: 0 },
});

export default ConsultHeader;
