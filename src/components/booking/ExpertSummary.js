import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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
      <View style={styles.langRow}>
        {expert.languages.split('|').map((lang, i, arr) => (
          <React.Fragment key={i}>
            <Text style={styles.lang}>{lang.trim()}</Text>
            {i < arr.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
      <Text style={styles.exp}>Experience: {expert.exp}</Text>
      <View style={styles.row}>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={10} color="#8AD4F3" />
          <Text style={styles.rating}> {expert.rating}</Text>
          <View style={styles.divider} />
          <Text style={styles.rating}>{expert.reviews} reviews</Text>
        </View>
        <Text style={styles.price}>@{expert.price}/min</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#EAECF0',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#00A1E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  imgWrap: { position: 'relative' },
  img: { width: 80, height: 90, borderRadius: 8 },
  dot: {
    position: 'absolute',
    bottom: 6,
    left: 3,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#53D466',
    borderWidth: 2,
    borderColor: '#fff',
  },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#394347', letterSpacing: 0 },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: '#F2F4F7',
    borderRadius: 4,
    paddingTop: 4,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    marginTop: 4,
    gap: 10,
    marginBottom: 8,
  },
  tagText: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0 },
  langRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4, gap: 4 },
  lang: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0 },
  divider: { width: 1, height: 10, backgroundColor: '#EAECF0' },
  exp: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#667C85', letterSpacing: 0, marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#667C85', letterSpacing: 0 },
  row: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  price: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#394347', letterSpacing: 0,marginLeft: 24 },
});

export default ExpertSummary;
