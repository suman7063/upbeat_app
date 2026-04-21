import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const CARDS = [
  {
    title: 'Speak to your heart',
    sub: 'Know your inner self',
    stat: '500+',
    icon: 'heart',
    gradient: ['#2E31E5', 'rgba(46,49,229,0.6)'],
  },
  {
    title: 'Seek clarity',
    sub: 'Clear your thoughts',
    stat: '100+',
    icon: 'bulb-outline',
    gradient: ['#3385FF', 'rgba(51,133,255,0.6)'],
  },
  {
    title: 'Find your peace',
    sub: 'Calm your anxious mind',
    stat: '200+',
    icon: 'leaf-outline',
    gradient: ['#7C3AED', 'rgba(124,58,237,0.6)'],
  },
];

const BotherCard = () => {
  const { width } = useWindowDimensions();
  const cardWidth = width - 48;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / (cardWidth + 12));
    setActiveIndex(idx);
  };

  return (
    <View style={{ marginTop: 12 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + 12}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        onMomentumScrollEnd={handleScroll}
      >
        {CARDS.map((card, i) => (
          <LinearGradient
            key={i}
            colors={card.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.card, { width: cardWidth }]}
          >
            <View style={styles.accent} />
            <View style={styles.content}>
              <Text style={styles.title}>{card.title}</Text>
              <Text style={styles.sub}>{card.sub}</Text>
              <Text style={styles.stat}>
                <Text style={styles.statBold}>{card.stat}</Text> people found it relieving
              </Text>
            </View>
            <View style={styles.iconWrap}>
              <Ionicons name={card.icon} size={40} color="rgba(255,255,255,0.25)" />
            </View>
          </LinearGradient>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 117,
    // Drop shadow from Figma: Y:4, Blur:6, Spread:-2, #307D99 7%
    shadowColor: '#307D99',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 3,
  },
  accent: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 4,
    marginRight: 14,
  },
  content: { flex: 1 },
  title: { color: '#fff', fontSize: 20, fontFamily: 'Inter_700Bold' },
  sub: { color: 'rgba(255,255,255,0.75)', fontSize: 13, fontFamily: 'Inter_400Regular', marginTop: 4 },
  stat: { color: '#fff', fontSize: 13, fontFamily: 'Inter_400Regular', marginTop: 12 },
  statBold: { fontFamily: 'Inter_700Bold' },
  iconWrap: { marginLeft: 12 },
});

export default BotherCard;
