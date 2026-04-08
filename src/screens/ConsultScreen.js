import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConsultHeader from '../components/consult/ConsultHeader';
import SearchBar from '../components/home/SearchBar';
import SuggestCard from '../components/consult/SuggestCard';
import CategoryChips from '../components/consult/CategoryChips';
import SolutionBanner from '../components/consult/SolutionBanner';
import ExpertListItem from '../components/consult/ExpertListItem';
import BottomTabBar from '../components/home/BottomTabBar';

const EXPERTS = [
  {
    id: '1',
    name: 'Shubhangi',
    tag: 'Relationship',
    languages: 'Hindi | English',
    exp: '6+ years',
    rating: 4.5,
    reviews: '2k',
    price: 29,
    wait: '05 min',
    online: true,
    img: 'https://i.pravatar.cc/150?img=49',
  },
  {
    id: '2',
    name: 'Lipika',
    tag: 'Career',
    languages: 'English',
    exp: '4+ years',
    rating: 4.6,
    reviews: '1.5k',
    price: 11,
    wait: '02 min',
    online: true,
    img: 'https://i.pravatar.cc/150?img=44',
  },
  {
    id: '3',
    name: 'Devansh',
    tag: 'Stress/Anxiety',
    languages: 'Hindi | English',
    exp: '5+ years',
    rating: 4.7,
    reviews: '3k',
    price: 18,
    wait: '03 min',
    online: false,
    img: 'https://i.pravatar.cc/150?img=15',
  },
];

const ConsultScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ConsultHeader />
      <SearchBar placeholder="Search for your expert or issues" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        <SuggestCard />
        <CategoryChips />
        <SolutionBanner />
        {EXPERTS.map((e) => (
          <ExpertListItem key={e.id} expert={e} />
        ))}
      </ScrollView>

      <BottomTabBar active="CONSULT" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
});

export default ConsultScreen;
