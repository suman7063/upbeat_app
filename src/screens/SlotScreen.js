import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import TrustBar from '../components/booking/TrustBar';
import PrimaryButton from '../components/PrimaryButton';
import { colors } from '../theme/colors';

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const TIME_SLOTS = [
  '11:00 AM', '01:00 PM', '03:00 PM',
  '05:00 PM', '07:00 PM', '09:00 PM',
];

const getDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(d);
  }
  return dates;
};

const SlotScreen = ({ route, navigation }) => {
  const { expert, amount } = route.params;
  const dates = getDates();

  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePay = () => {
    if (!selectedTime) {
      Alert.alert('Select a time slot', 'Please choose a time to continue');
      return;
    }
    setShowSuccess(true);
  };

  const isSameDay = (a, b) =>
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Select from available slots</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={26} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View>

        {/* Date */}
        <Text style={styles.sectionLabel}>Date</Text>
        <View style={styles.dateGrid}>
          {dates.map((d, i) => {
            const active = isSameDay(d, selectedDate);
            return (
              <TouchableOpacity
                key={i}
                style={[styles.dateChip, active && styles.dateChipActive]}
                onPress={() => setSelectedDate(d)}
              >
                <Text style={[styles.dateDay, active && styles.dateDayActive]}>
                  {DAY_NAMES[d.getDay()]}
                </Text>
                <Text style={[styles.dateNum, active && styles.dateNumActive]}>
                  {d.getDate()} {MONTH_NAMES[d.getMonth()]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Time */}
        <Text style={styles.sectionLabel}>Time</Text>
        <View style={styles.timeGrid}>
          {TIME_SLOTS.map((t) => {
            const active = selectedTime === t;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.timeChip, active && styles.timeChipActive]}
                onPress={() => setSelectedTime(t)}
              >
                <Text style={[styles.timeText, active && styles.timeTextActive]}>{t}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

      </View>

      <TrustBar />

      <View style={styles.footer}>
        <PrimaryButton title={`Pay ${amount} to book slot`} onPress={handlePay} />
      </View>

      <Modal visible={showSuccess} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.successSheet}>
            <View style={styles.checkCircle}>
              <Ionicons name="checkmark" size={36} color="#fff" />
            </View>
            <Text style={styles.successTitle}>Slot booked successfully!</Text>
            <Text style={styles.successSub}>
              {expert.name} · {selectedTime}
            </Text>
            <TouchableOpacity
              style={styles.doneBtn}
              onPress={() => navigation.popToTop()}
            >
              <Text style={styles.doneBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingTop: 20,
    paddingBottom: 8,
  },
  title: { fontSize: 18, fontFamily: 'Inter_800ExtraBold', color: colors.text, flex: 1 },
  sectionLabel: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: colors.text,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 10,
  },

  // Date grid
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
  },
  dateChip: {
    width: '22%',
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#fff',
  },
  dateChipActive: {
    borderColor: colors.primary,
    backgroundColor: '#EBF5FD',
  },
  dateDay: { fontSize: 12, color: colors.subText },
  dateDayActive: { color: colors.primary },
  dateNum: { fontSize: 13, fontFamily: 'Inter_700Bold', color: colors.text, marginTop: 2 },
  dateNumActive: { color: colors.primary },

  // Time grid
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 10,
    height: 250,
  },
  timeChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#fff',
  },
  timeChipActive: {
    borderColor: colors.primary,
    backgroundColor: '#EBF5FD',
  },
  timeText: { fontSize: 14, color: colors.text },
  timeTextActive: { color: colors.primary, fontFamily: 'Inter_600SemiBold' },

  footer: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 0, backgroundColor: '#fff' },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  successSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 32,
    paddingBottom: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#394347',
    letterSpacing: 0,
  },
  successSub: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#667C85',
    marginTop: 6,
    letterSpacing: 0,
  },
  doneBtn: {
    marginTop: 24,
    backgroundColor: '#00A1E5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 48,
  },
  doneBtnText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
    letterSpacing: 0,
  },
});

export default SlotScreen;
