import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const BotherCard = () => (
  <View style={styles.card}>
    <Text style={styles.title}>What's bothering you?</Text>
    <Text style={styles.sub}>Get guided solutions for your issues</Text>
    <Text style={styles.stat}>
      <Text style={{ fontWeight: '700' }}>500+</Text> people found it relieving
    </Text>
    <View style={styles.inputBox}>
      <TextInput
        style={styles.input}
        placeholder="Enter your issue here..."
        placeholderTextColor="rgba(255,255,255,0.8)"
      />
      <Ionicons name="send" size={20} color="#fff" />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#5B5BD6',
    borderRadius: 16,
    padding: 20,
  },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  sub: { color: '#E0E0FF', fontSize: 14, marginTop: 4 },
  stat: { color: '#fff', fontSize: 14, marginTop: 16 },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 12,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    padding: 0,
    height: 22,
    letterSpacing: 1,
  },
});

export default BotherCard;
