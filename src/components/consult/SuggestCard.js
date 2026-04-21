import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const SuggestCard = () => (
  <View style={styles.card}>
    <Text style={styles.title}>Not sure whom to connect with?</Text>
    <Text style={styles.sub}>Let's help you on expert selection</Text>
    <View style={styles.row}>
      <Text style={styles.stat}>
        <Text style={{ fontFamily: 'Inter_700Bold' }}>500+</Text> people found this helpful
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
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#E8F1FB',
  },
  title: { fontSize: 18, fontFamily: 'Inter_800ExtraBold', color: colors.text },
  sub: { fontSize: 14, color: colors.subText, marginTop: 4 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  stat: { fontSize: 13, color: colors.text, flex: 1 },
  btn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  btnText: { color: colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
});

export default SuggestCard;
