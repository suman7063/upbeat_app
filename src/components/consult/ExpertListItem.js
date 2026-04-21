import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme/colors';

const ExpertListItem = ({ expert }) => {
  const navigation = useNavigation();
  return (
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
      <TouchableOpacity
        style={[styles.btn, styles.bookBtn]}
        onPress={() => navigation.navigate('BookNow', { expert, mode: 'book' })}
      >
        <Text style={styles.bookText}>Book slot</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.btn, styles.callBtn]}
        onPress={() => navigation.navigate('BookNow', { expert, mode: 'call' })}
      >
        <Text style={styles.callText}>Call now</Text>
      </TouchableOpacity>
      <Text style={styles.wait}>~ Wait {expert.wait}</Text>
    </View>
  </View>
  );
};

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
  imgWrap: { position: 'relative', width: 72, height: 100 },
  img: { width: 72, height: 90, borderRadius: 8 },
  onlineDot: {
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
  middle: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontFamily: 'Inter_700Bold', color: colors.text },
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
    paddingVertical: 6,
    marginTop: 6,
    width: 90,
    alignItems: 'center',
  },
  bookBtn: { borderColor: colors.primary },
  bookText: { color: colors.primary, fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  callBtn: { borderColor: '#F59E0B' },
  callText: { color: '#F59E0B', fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  wait: { fontSize: 10, color: colors.subText, marginTop: 4 },
});

export default ExpertListItem;
