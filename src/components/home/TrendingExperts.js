import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ExpertCard from './ExpertCard';
import { colors } from '../../theme/colors';

const EXPERTS = [
  { id: '1', name: 'Satyanshu', tag: 'Career', exp: '5+ years', rating: 4.5, reviews: '2k', price: 15, img: 'https://i.pravatar.cc/150?img=12' },
  { id: '2', name: 'Khushi', tag: 'Parent-child, Stress', exp: '4+ years', rating: 4.6, reviews: '4k', price: 19, img: 'https://i.pravatar.cc/150?img=47' },
  { id: '3', name: 'Devansh', tag: 'Anxiety', exp: '6+ years', rating: 4.7, reviews: '3k', price: 20, img: 'https://i.pravatar.cc/150?img=15' },
];

const TrendingExperts = () => {
  const navigation = useNavigation();
  return (
  <>
    <View style={styles.header}>
      <Text style={styles.title}>Trending experts on UpBeat</Text>
      <TouchableOpacity onPress={() => navigation.navigate('Consult')}>
        <Text style={styles.viewAll}>View all</Text>
      </TouchableOpacity>
    </View>
    <FlatList
      data={EXPERTS}
      horizontal
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
      renderItem={({ item }) => <ExpertCard expert={item} />}
    />
  </>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  title: { fontSize: 16, fontFamily: 'Inter_500Medium', color: '#394347', letterSpacing: 0 },
  viewAll: { color: colors.primary, fontSize: 14, fontFamily: 'Inter_400Regular', textDecorationLine: 'underline', letterSpacing: 0 },
});

export default TrendingExperts;
