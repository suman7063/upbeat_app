import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const SuggestCard = () => (
  <View style={styles.card}>
    <Text style={styles.title}>Not sure whom to connect with? 🥴</Text>
    <Text style={styles.sub}>Let's help you on expert selection</Text>
    <View style={styles.row}>
      <Text style={styles.stat}>
        <Text style={styles.statBold}>500+</Text> people found this helpful
      </Text>
      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Suggest me expert</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 28,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#E8F1FB',
    minHeight: 120,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#394347',
    lineHeight: 22,
    letterSpacing: 0,
  },
  sub: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#394347',
    lineHeight: 20,
    letterSpacing: 0,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  stat: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0, flex: 1 },
  statBold: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  btn: {
    borderWidth: 1,
    borderColor: '#00A1E5',
    borderRadius: 8,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 12,
    paddingRight: 12,
    backgroundColor: '#fff',
  },
  btnText: { color: '#00A1E5', fontFamily: 'Inter_600SemiBold', fontSize: 12, lineHeight: 18, letterSpacing: 0.15 },
});

export default SuggestCard;
