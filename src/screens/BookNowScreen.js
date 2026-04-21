import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ExpertSummary from '../components/booking/ExpertSummary';
import SessionType from '../components/booking/SessionType';
import SessionDuration from '../components/booking/SessionDuration';
import TrustBar from '../components/booking/TrustBar';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';

const PRICES = {
  20: 551,
  30: 800,
  45: 1148,
  60: 1462,
  90: 2036,
};

const BookNowScreen = ({ expert, mode = 'book', onClose, onSelectSlots, onPay }) => {
  const isCallMode = mode === 'call';
  const [type, setType] = useState(isCallMode ? 'call' : null);
  const [duration, setDuration] = useState(isCallMode ? 20 : null);

  const buttonTitle = () => {
    if (isCallMode && duration) {
      return `Pay ${PRICES[duration]} to start ${type === 'video' ? 'video' : 'call'}`;
    }
    return 'Select available slots';
  };

  const handleSelectSlots = () => {
    if (!type || !duration) {
      Alert.alert('Incomplete', 'Please select session type and duration');
      return;
    }
    if (isCallMode) {
      onPay(PRICES[duration]);
    } else {
      onSelectSlots(PRICES[duration]);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <View style={styles.header}>
        <Text style={styles.title}>Confirm consultation details</Text>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={26} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flexShrink: 1 }} contentContainerStyle={{ paddingBottom: 8 }}>
        <ExpertSummary expert={expert} />
        <SessionType value={type} onChange={setType} />
        <SessionDuration value={duration} onChange={setDuration} />
      </ScrollView>

      <TrustBar />

      <View style={styles.footer}>
        <PrimaryButton title={buttonTitle()} onPress={handleSelectSlots} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: { fontSize: 20, fontFamily: 'Inter_500Medium', color: '#394347', letterSpacing: 0, flex: 1 },
  footer: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, backgroundColor: '#fff' },
});

export default BookNowScreen;
