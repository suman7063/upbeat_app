import React, { useState } from 'react';
import { Modal, View, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import ConsultHeader from '../components/consult/ConsultHeader';
import SearchBar from '../components/home/SearchBar';
import SuggestCard from '../components/consult/SuggestCard';
import CategoryChips from '../components/consult/CategoryChips';
import ExpertListItem from '../components/consult/ExpertListItem';
import BottomTabBar from '../components/home/BottomTabBar';
import BookNowScreen from './BookNowScreen';
import SlotScreen from './SlotScreen';
import RazorpayModal from '../components/RazorpayModal';
import PaymentSuccessScreen from './PaymentSuccessScreen';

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
  const navigation = useNavigation();
  const [bookingExpert, setBookingExpert] = useState(null);
  const [bookingMode, setBookingMode] = useState('book');
  const [showBooking, setShowBooking] = useState(false);
  const [showSlot, setShowSlot] = useState(false);
  const [slotAmount, setSlotAmount] = useState(null);
  const [razorpayAmount, setRazorpayAmount] = useState(null);
  // 'razorpay' | 'success' | null
  const [paymentStep, setPaymentStep] = useState(null);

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
        {EXPERTS.map((e) => (
          <ExpertListItem
            key={e.id}
            expert={e}
            onBookSlot={(expert) => {
              setBookingExpert(expert);
              setBookingMode('book');
              setShowBooking(true);
            }}
            onCallNow={(expert) => {
              setBookingExpert(expert);
              setBookingMode('call');
              setShowBooking(true);
            }}
          />
        ))}
      </ScrollView>

      <BottomTabBar active="CONSULT" />

      <Modal visible={showBooking} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            {bookingExpert && (
              <BookNowScreen
                expert={bookingExpert}
                mode={bookingMode}
                onClose={() => setShowBooking(false)}
                onSelectSlots={(amount) => {
                  setSlotAmount(amount);
                  setShowBooking(false);
                  setShowSlot(true);
                }}
                onPay={(amount) => {
                  setShowBooking(false);
                  setRazorpayAmount(amount);
                  setPaymentStep('razorpay');
                }}
              />
            )}
          </View>
        </View>
      </Modal>

      <Modal visible={showSlot} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            {bookingExpert && (
              <SlotScreen
                expert={bookingExpert}
                amount={slotAmount}
                onClose={() => setShowSlot(false)}
                onPay={() => {
                  setShowSlot(false);
                  setBookingExpert(null);
                  navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
                }}
              />
            )}
          </View>
        </View>
      </Modal>

      <Modal visible={paymentStep !== null} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={paymentStep === 'success' ? styles.modalSheet : styles.razorpaySheet}>
            {bookingExpert && paymentStep === 'razorpay' && (
              <RazorpayModal
                amount={razorpayAmount}
                expert={bookingExpert}
                onClose={() => setPaymentStep(null)}
                onSuccess={() => setPaymentStep('success')}
              />
            )}
            {bookingExpert && paymentStep === 'success' && (
              <PaymentSuccessScreen
                expert={bookingExpert}
                amount={razorpayAmount}
                onNavigateToCall={() => {
                  setPaymentStep(null);
                  navigation.navigate('Call', { expert: bookingExpert, amount: razorpayAmount });
                }}
              />
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    maxHeight: '90%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  razorpaySheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
});

export default ConsultScreen;
