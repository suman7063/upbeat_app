import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const METHODS = [
  { key: 'upi', icon: 'phone-portrait-outline', label: 'UPI', sub: 'GPay, PhonePe, Paytm & more' },
  { key: 'card', icon: 'card-outline', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Rupay' },
  { key: 'netbanking', icon: 'business-outline', label: 'Net Banking', sub: 'All major banks supported' },
];

const RazorpayModal = ({ amount, expert, onSuccess, onClose }) => {
  const [selected, setSelected] = useState('upi');
  const [paying, setPaying] = useState(false);

  const handlePay = () => {
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      onSuccess();
    }, 1800);
  };

  return (
    <View style={styles.sheet}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.rzpLabel}>razorpay</Text>
          <Text style={styles.amount}>₹{amount}</Text>
          <Text style={styles.merchant}>{expert?.name ?? 'UpBeat Session'}</Text>
        </View>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Ionicons name="close" size={22} color="#666" />
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* Payment methods */}
      <Text style={styles.methodTitle}>Choose Payment Method</Text>
      {METHODS.map((m) => (
        <TouchableOpacity
          key={m.key}
          style={[styles.methodRow, selected === m.key && styles.methodActive]}
          onPress={() => setSelected(m.key)}
        >
          <View style={[styles.methodIcon, selected === m.key && styles.methodIconActive]}>
            <Ionicons name={m.icon} size={20} color={selected === m.key ? '#00A1E5' : '#667C85'} />
          </View>
          <View style={styles.methodText}>
            <Text style={[styles.methodLabel, selected === m.key && { color: '#00A1E5' }]}>{m.label}</Text>
            <Text style={styles.methodSub}>{m.sub}</Text>
          </View>
          {selected === m.key && <Ionicons name="checkmark-circle" size={20} color="#00A1E5" />}
        </TouchableOpacity>
      ))}

      {/* Pay button */}
      <TouchableOpacity style={styles.payBtn} onPress={handlePay} disabled={paying}>
        {paying
          ? <ActivityIndicator color="#fff" />
          : <Text style={styles.payBtnText}>Pay ₹{amount}</Text>
        }
      </TouchableOpacity>

      <Text style={styles.secure}>
        <Ionicons name="lock-closed" size={11} color="#667C85" /> Secured by Razorpay
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  sheet: { backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 24, paddingBottom: 32 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  rzpLabel: { fontSize: 12, fontFamily: 'Inter_600SemiBold', color: '#072654', letterSpacing: 1 },
  amount: { fontSize: 26, fontFamily: 'Inter_700Bold', color: '#394347', marginTop: 4 },
  merchant: { fontSize: 13, fontFamily: 'Inter_400Regular', color: '#667C85', marginTop: 2 },
  closeBtn: { padding: 4 },
  divider: { height: 1, backgroundColor: '#F2F4F7', marginVertical: 16 },
  methodTitle: { fontSize: 13, fontFamily: 'Inter_500Medium', color: '#667C85', marginBottom: 12 },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EAECF0',
    marginBottom: 10,
    gap: 12,
  },
  methodActive: { borderColor: '#00A1E5', backgroundColor: '#F0FAFF' },
  methodIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodIconActive: { backgroundColor: '#E6F6FC' },
  methodText: { flex: 1 },
  methodLabel: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#394347' },
  methodSub: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#667C85', marginTop: 2 },
  payBtn: {
    backgroundColor: '#00A1E5',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  payBtnText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#fff' },
  secure: { fontSize: 11, fontFamily: 'Inter_400Regular', color: '#667C85', textAlign: 'center', marginTop: 12 },
});

export default RazorpayModal;
