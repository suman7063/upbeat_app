import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const PaymentSuccessScreen = ({ route, navigation }) => {
  const { expert, amount } = route.params;
  const [countdown, setCountdown] = useState(10);
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [spin]);

  useEffect(() => {
    if (countdown <= 0) return;
    const id = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(id);
  }, [countdown]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Success Card */}
      <View style={styles.successCard}>
        <View style={styles.checkCircle}>
          <Ionicons name="checkmark" size={50} color="#fff" />
        </View>
        <Text style={styles.successText}>Payment for Rs {amount} successful</Text>
      </View>

      {/* Avatar with ring */}
      <View style={styles.avatarWrap}>
        <View style={styles.ringWrap}>
          <Animated.View style={[styles.ring, { transform: [{ rotate }] }]} />
          <Image source={{ uri: expert.img }} style={styles.avatar} />
        </View>
        <Text style={styles.initText}>
          Initiating your call with{' '}
          <Text style={{ fontFamily: 'Inter_700Bold' }}>{expert.name}</Text> in{' '}
          <Text style={{ fontFamily: 'Inter_700Bold' }}>~{countdown} sec</Text>
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Reschedule */}
      <View style={styles.rescheduleBox}>
        <View style={styles.row}>
          <Ionicons name="time-outline" size={18} color={colors.text} />
          <Text style={styles.rescheduleTitle}>Want to re-schedule this call?</Text>
        </View>
        <Text style={styles.rescheduleSub}>
          You can schedule your call up to 5 days in advance
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Call', { expert, amount })}>

          <Text style={styles.holdLink}>Hold & schedule call</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  successCard: {
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    marginTop: 16,
  },
  checkCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text,
    marginTop: 18,
  },
  avatarWrap: { alignItems: 'center', marginTop: 40 },
  ringWrap: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: '#E0F2FE',
    borderTopColor: colors.primary,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  initText: {
    fontSize: 14,
    color: colors.text,
    marginTop: 16,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 24,
  },
  rescheduleBox: { alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rescheduleTitle: { fontSize: 15, fontFamily: 'Inter_700Bold', color: colors.text },
  rescheduleSub: { fontSize: 13, color: colors.subText, marginTop: 6 },
  holdLink: {
    fontSize: 15,
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 12,
  },
});

export default PaymentSuccessScreen;
