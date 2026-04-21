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
      <Ionicons name="star" size={13} color="#8AD4F3" /> {expert.rating} | {expert.reviews} Reviews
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
  name: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#394347', letterSpacing: 0 },
  tag: {
    borderRadius: 4,
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    marginTop: 4,
    backgroundColor: '#F2F4F7',
  },
  tagText: { fontSize: 11, color: colors.subText, fontFamily: 'Inter_400Regular' },
  exp: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#667C85', letterSpacing: 0, marginTop: 6 },
  rating: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#667C85', letterSpacing: 0, marginTop: 2 },
  btn: {
    borderWidth: 1,
    borderColor: '#8AD4F3',
    borderRadius: 8,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 12,
    paddingRight: 12,
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  btnText: { color: colors.primary, fontSize: 12, fontFamily: 'Inter_400Regular' },
});

export default ExpertCard;
