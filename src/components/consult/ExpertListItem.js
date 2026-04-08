import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const ExpertListItem = ({ expert }) => (
  <View style={styles.card}>
    <View style={styles.imgWrap}>
      <Image source={{ uri: expert.img }} style={styles.img} />
      {expert.online && <View style={styles.onlineDot} />}
    </View>

    <View style={styles.middle}>
      <Text style={styles.name}>{expert.name}</Text>
      <View style={styles.tag}>
        <Text style={styles.tagText}>{expert.tag}</Text>
      </View>
      <Text style={styles.lang}>{expert.languages}</Text>
      <Text style={styles.exp}>Experience: {expert.exp}</Text>
      <Text style={styles.rating}>
        <Ionicons name="star" size={12} color={colors.primary} /> {expert.rating} | {expert.reviews} reviews
      </Text>
    </View>

    <View style={styles.right}>
      <Text style={styles.price}>@{expert.price}/min</Text>
      <TouchableOpacity style={[styles.btn, styles.bookBtn]}>
        <Text style={styles.bookText}>Book slot</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.callBtn]}>
        <Text style={styles.callText}>Call now</Text>
      </TouchableOpacity>
      <Text style={styles.wait}>~ Wait {expert.wait}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: '#fff',
  },
  imgWrap: { position: 'relative' },
  img: { width: 72, height: 72, borderRadius: 8 },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#fff',
  },
  middle: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  tag: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  tagText: { fontSize: 11, color: colors.subText },
  lang: { fontSize: 12, color: colors.subText, marginTop: 4 },
  exp: { fontSize: 12, color: colors.subText, marginTop: 2 },
  rating: { fontSize: 12, color: colors.subText, marginTop: 2 },
  right: { alignItems: 'center', justifyContent: 'flex-start' },
  price: { fontSize: 13, color: colors.subText, marginBottom: 6 },
  btn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 6,
  },
  bookBtn: { borderColor: colors.primary },
  bookText: { color: colors.primary, fontSize: 12, fontWeight: '600' },
  callBtn: { borderColor: '#F59E0B' },
  callText: { color: '#F59E0B', fontSize: 12, fontWeight: '600' },
  wait: { fontSize: 10, color: colors.subText, marginTop: 4 },
});

export default ExpertListItem;
