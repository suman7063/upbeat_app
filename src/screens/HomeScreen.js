import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from '../components/home/HomeHeader';
import SearchBar from '../components/home/SearchBar';
import MoodChips from '../components/home/MoodChips';
import BotherCard from '../components/home/BotherCard';
import TrendingExperts from '../components/home/TrendingExperts';
import BottomTabBar from '../components/home/BottomTabBar';
import SolutionBanner from '../components/consult/SolutionBanner';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';

const HomeScreen = ({ route }) => {
  const { name = 'Maya' } = route?.params || {};

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <HomeHeader />
      <SearchBar />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        <Text style={styles.welcome}>
          Welcome back, <Text style={styles.welcomeBold}>{name}</Text> !
        </Text>
        <BotherCard />
        <SolutionBanner />
        <Text style={styles.feelText}>How are you feeling ?</Text>
        
        <MoodChips />

        

        
        <TrendingExperts />
      </ScrollView>

      <BottomTabBar active="Home" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  welcome: { fontSize: 20, fontFamily: typography.label.fontFamily, marginHorizontal: 16, marginTop: 18, color: colors.text },
  welcomeBold: { fontFamily: 'Inter_700Bold' },
  feelText: { fontSize: 16, fontFamily: 'Inter_500Medium', marginHorizontal: 16, marginTop: 24, color: '#394347', letterSpacing: 0 },
});

export default HomeScreen;
