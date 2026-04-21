import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const CHIPS = [
  'Helpful',
  'Supportive',
  'Clear guidance',
  'Needs improvement',
  'Professional',
];

const SESSION_DETAILS = [
  { icon: 'calendar-outline', text: '12 Jan 2026' },
  { icon: 'time-outline', text: '20 mins' },
  { icon: 'pricetag-outline', text: 'Work stress & time management' },
  { icon: 'call-outline', text: 'Audio call via UpBeat' },
];

const getInitials = (name = '') => {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || '';
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const ReviewScreen = ({ expert: expertProp, onClose, onSubmit, route, navigation }) => {
  const expert = expertProp ?? route?.params?.expert;
  const handleClose = onClose ?? (() => navigation?.goBack());
  const handleSubmitNav = onSubmit ?? (() => navigation?.reset({ index: 0, routes: [{ name: 'Home' }] }));
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [activeChips, setActiveChips] = useState([]);

  const toggleChip = (chip) => {
    setActiveChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const handleSubmit = () => {
    if (rating === 0) return;
    handleSubmitNav();
  };

  return (
    <View style={styles.overlay}>
      <SafeAreaView style={styles.sheet} edges={['bottom']}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Review Card */}
          <View style={styles.card}>
            <View style={styles.header}>
              <View style={styles.headerTextBlock}>
                <Text style={styles.headerTitle}>Rate your session</Text>
                <Text style={styles.headerSubtitle}>with {expert?.name || 'Expert'}</Text>
              </View>
              <TouchableOpacity onPress={handleClose} hitSlop={8}>
                <Ionicons name="close" size={24} color="#394347" />
              </TouchableOpacity>
            </View>

            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.7}>
                  <Ionicons
                    name={star <= rating ? 'star' : 'star-outline'}
                    size={32}
                    color={star <= rating ? '#00A1E5' : '#D1D5DB'}
                  />
                </TouchableOpacity>
              ))}
            </View>

            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Write your feedback about the session..."
              placeholderTextColor="#9CA3AF"
              value={feedback}
              onChangeText={setFeedback}
              textAlignVertical="top"
            />

            <View style={styles.chipsRow}>
              {CHIPS.map((chip) => {
                const isActive = activeChips.includes(chip);
                return (
                  <TouchableOpacity
                    key={chip}
                    style={[styles.chip, isActive && styles.chipActive]}
                    onPress={() => toggleChip(chip)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{chip}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={[styles.submitButton, rating === 0 && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              activeOpacity={rating === 0 ? 1 : 0.8}
            >
              <Text style={styles.submitButtonText}>Submit Review</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionDivider} />

          {/* Session Details Card */}
          <View style={styles.detailsCard}>
            <Text style={styles.detailsTitle}>Session Details</Text>

            <View style={styles.expertRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{getInitials(expert?.name)}</Text>
              </View>
              <View style={styles.expertInfo}>
                <Text style={styles.expertName}>{expert?.name || 'Expert'}</Text>
                {expert?.tag && (
                  <View style={styles.tagChip}>
                    <Text style={styles.tagChipText}>{expert.tag}</Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.divider} />

            {SESSION_DETAILS.map(({ icon, text }) => (
              <View key={icon} style={styles.detailRow}>
                <Ionicons name={icon} size={18} color="#667C85" />
                <Text style={styles.detailText}>{text}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    maxHeight: '90%',
  },
  container: {
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 32,
    gap: 16,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#EAECF0',
    marginHorizontal: -20,
  },

  /* Review Card */
  card: {
    backgroundColor: '#fff',
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  headerTextBlock: {
    gap: 4,
  },
  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: '#394347',
  },
  headerSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#667C85',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  textInput: {
    height: 100,
    borderWidth: 1,
    borderColor: '#EAECF0',
    borderRadius: 12,
    padding: 12,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#394347',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EAECF0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
  },
  chipActive: {
    borderColor: '#00A1E5',
    backgroundColor: '#E6F6FC',
  },
  chipText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#394347',
  },
  chipTextActive: {
    color: '#00A1E5',
  },
  submitButton: {
    borderRadius: 12,
    backgroundColor: '#00A1E5',
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  submitButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: '#fff',
  },

  /* Session Details Card */
  detailsCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  detailsTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: '#394347',
  },
  expertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#00A1E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: '#fff',
  },
  expertInfo: {
    gap: 4,
  },
  expertName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: '#394347',
  },
  tagChip: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EAECF0',
    paddingVertical: 2,
    paddingHorizontal: 10,
    backgroundColor: '#F9FAFB',
  },
  tagChipText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#667C85',
  },
  divider: {
    height: 1,
    backgroundColor: '#EAECF0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#667C85',
    flex: 1,
  },
});

export default ReviewScreen;
