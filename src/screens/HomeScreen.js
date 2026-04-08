import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from '../components/home/HomeHeader';
import SearchBar from '../components/home/SearchBar';
import MoodChips from '../components/home/MoodChips';
import BotherCard from '../components/home/BotherCard';
import TrendingExperts from '../components/home/TrendingExperts';
import BottomTabBar from '../components/home/BottomTabBar';
import { colors } from '../theme/colors';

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
        <Text style={styles.feelText}>How are you feeling ?</Text>

        <MoodChips />
        <BotherCard />
        <TrendingExperts />
      </ScrollView>

      <BottomTabBar active="Home" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  welcome: { fontSize: 22, marginHorizontal: 16, marginTop: 18, color: colors.text },
  welcomeBold: { fontWeight: '800' },
  feelText: { fontSize: 16, marginHorizontal: 16, marginTop: 4, color: colors.text },
});

export default HomeScreen;
