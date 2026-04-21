import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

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
      <View style={styles.langRow}>
        {expert.languages.split('|').map((lang, i, arr) => (
          <React.Fragment key={i}>
            <Text style={styles.lang}>{lang.trim()}</Text>
            {i < arr.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
      <Text style={styles.exp}>Experience: {expert.exp}</Text>
      <View style={styles.ratingRow}>
        <Ionicons name="star" size={10} color="#8AD4F3" />
        <Text style={styles.rating}> {expert.rating}</Text>
        <View style={styles.divider} />
        <Text style={styles.rating}>{expert.reviews} reviews</Text>
      </View>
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
    marginTop: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EAECF0',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    shadowColor: '#00A1E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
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
  name: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#394347', letterSpacing: 0 },
  tag: {
    alignSelf: 'flex-start',
    borderRadius: 4,
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    marginTop: 4,
    backgroundColor: '#F2F4F7',
    gap: 10,
    marginBottom:8
  },
  tagText: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0 },
  langRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4 },
  lang: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0 },
  exp: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#667C85', letterSpacing: 0, marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2, gap: 4 },
  rating: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#667C85', letterSpacing: 0 },
  divider: { width: 1, height: 10, backgroundColor: '#667C85' },
  right: { alignItems: 'center', justifyContent: 'flex-start' },
  price: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0, marginBottom: 6 },
  btn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingTop: 6,
    paddingBottom: 6,
    paddingLeft: 12,
    paddingRight: 12,
    marginTop: 6,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  bookBtn: { borderColor: '#00A1E5' },
  bookText: { color: '#00A1E5', fontSize: 12, fontFamily: 'Inter_400Regular', letterSpacing: 0 },
  callBtn: { borderColor: '#FF9500' },
  callText: { color: '#FF9500', fontSize: 12, fontFamily: 'Inter_400Regular' },
  wait: { fontSize: 8, fontFamily: 'Inter_400Regular', color: '#FF9500', letterSpacing: 0, marginTop: 4 },
});

export default ExpertListItem;
