import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const ExpertCard = ({ expert }) => (
  <View style={styles.card}>
    <Image source={{ uri: expert.img }} style={styles.img} />
    <Text style={styles.name}>{expert.name}</Text>
    <View style={styles.tag}>
      <Text style={styles.tagText}>{expert.tag}</Text>
    </View>
    <Text style={styles.exp}>Experience: {expert.exp}</Text>
    <Text style={styles.rating}>
      <Ionicons name="star" size={12} color={colors.primary} /> {expert.rating} | {expert.reviews} Reviews
    </Text>
    <TouchableOpacity style={styles.btn}>
      <Text style={styles.btnText}>Consult @{expert.price}/min</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  card: {
    width: 170,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  img: { width: 70, height: 70, borderRadius: 35, marginBottom: 8 },
  name: { fontSize: 16, fontFamily: 'Inter_700Bold', color: colors.text },
  tag: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  tagText: { fontSize: 11, color: colors.subText },
  exp: { fontSize: 12, color: colors.subText, marginTop: 6 },
  rating: { fontSize: 12, color: colors.subText, marginTop: 2 },
  btn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 8,
  },
  btnText: { color: colors.primary, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
});

export default ExpertCard;
