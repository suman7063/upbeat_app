import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

const ExpertSummary = ({ expert }) => (
  <View style={styles.card}>
    <View style={styles.imgWrap}>
      <Image source={{ uri: expert.img }} style={styles.img} />
      {expert.online && <View style={styles.dot} />}
    </View>
    <View style={styles.info}>
      <Text style={styles.name}>{expert.name}</Text>
      <View style={styles.tag}>
        <Text style={styles.tagText}>{expert.tag}</Text>
      </View>
      <Text style={styles.lang}>{expert.languages}</Text>
      <Text style={styles.exp}>Experience: {expert.exp}</Text>
      <View style={styles.row}>
        <Text style={styles.rating}>
          <Ionicons name="star" size={12} color={colors.primary} /> {expert.rating} | {expert.reviews} reviews
        </Text>
        <Text style={styles.price}>@{expert.price}/min</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginTop: 12,
  },
  imgWrap: { position: 'relative' },
  img: { width: 80, height: 80, borderRadius: 8 },
  dot: {
    position: 'absolute',
    bottom: 6,
    left: 3,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#fff',
  },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontFamily: 'Inter_700Bold', color: colors.text },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.inputBg,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  tagText: { fontSize: 11, color: colors.text },
  lang: { fontSize: 12, color: colors.subText, marginTop: 4 },
  exp: { fontSize: 12, color: colors.subText, marginTop: 2 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  rating: { fontSize: 12, color: colors.subText },
  price: { fontSize: 13, color: colors.text, fontFamily: 'Inter_600SemiBold' },
});

export default ExpertSummary;
