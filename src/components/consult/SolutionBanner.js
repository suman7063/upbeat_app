import React, { useRef, useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';

const SLIDES = [
  {
    emoji: '🎯',
    text: 'Find outcome oriented solutions to your problems with UpBeat',
  },
  {
    emoji: '💬',
    text: 'Talk to verified experts and get personalised guidance',
  },
  {
    emoji: '🧘',
    text: 'Take care of your mental health with guided sessions',
  },
  {
    emoji: '⭐',
    text: 'Thousands of happy users trust UpBeat every day',
  },
];

const SolutionBanner = () => {
  const { width } = useWindowDimensions();
  const cardWidth = width - 32; // 16 margin on each side
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (indexRef.current + 1) % SLIDES.length;
      indexRef.current = next;
      setActiveIndex(next);
      scrollRef.current?.scrollTo({ x: next * cardWidth, animated: true });
    }, 3000);
    return () => clearInterval(interval);
  }, [cardWidth]);

  const handleScroll = (e) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / cardWidth);
    indexRef.current = idx;
    setActiveIndex(idx);
  };

  return (
    <View style={[styles.wrapper, { marginTop: 20 }]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={{ borderRadius: 12 }}
      >
        {SLIDES.map((slide, i) => (
          <View key={i} style={[styles.slide, { width: cardWidth }]}>
            <Text style={styles.emoji}>{slide.emoji}</Text>
            <Text style={styles.text}>{slide.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    paddingBottom: 14,
    overflow: 'hidden',
  },
  slide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
  },
  emoji: { fontSize: 40 },
  text: { fontSize: 14, fontFamily: 'Inter_700Bold', color: '#2E7D32', flex: 1 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#A5D6A7',
  },
  dotActive: { backgroundColor: '#2E7D32' },
});

export default SolutionBanner;
