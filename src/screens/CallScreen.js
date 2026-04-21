import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ReviewScreen from './ReviewScreen';

const INITIAL_SECONDS = 20 * 60; // 20 minutes

const formatTime = (totalSeconds) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const CallScreen = ({ route, navigation }) => {
  const { expert } = route.params || {};
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [showReview, setShowReview] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const minsLeft = Math.floor(secondsLeft / 60);
  const secsLeft = secondsLeft % 60;
  const timeDisplay = formatTime(secondsLeft);

  const handleEnd = () => {
    clearInterval(timerRef.current);
    setShowReview(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Expert Name */}
      <Text style={styles.expertName}>{expert?.name || 'Expert'}</Text>

      {/* Private Confidential */}
      <View style={styles.confidentialRow}>
        <Ionicons name="shield-checkmark-outline" size={16} color="#667C85" />
        <Text style={styles.confidentialText}>Private Confidential</Text>
      </View>

      {/* Expert Photo */}
      <View style={styles.photoContainer}>
        <Image
          source={{ uri: expert?.img || 'https://i.pravatar.cc/150?img=49' }}
          style={styles.photo}
        />
      </View>

      {/* Timer */}
      <View style={styles.timerRow}>
        <Text style={styles.timerValue}>{timeDisplay}</Text>
        <Text style={styles.timerLabel}> Mins left</Text>
      </View>

      {/* Extend Call Button */}
      <TouchableOpacity style={styles.extendButton} activeOpacity={0.7}>
        <Text style={styles.extendButtonText}>Extend call duration</Text>
      </TouchableOpacity>

      {/* Bottom Controls */}
      <View style={styles.controlsRow}>
        {/* Mute */}
        <View style={styles.controlItem}>
          <TouchableOpacity style={styles.controlButton} activeOpacity={0.7}>
            <Ionicons name="mic-off" size={28} color="#394347" />
          </TouchableOpacity>
          <Text style={styles.controlLabel}>Mute</Text>
        </View>

        {/* Speaker */}
        <View style={styles.controlItem}>
          <TouchableOpacity style={styles.controlButton} activeOpacity={0.7}>
            <Ionicons name="volume-high" size={28} color="#394347" />
          </TouchableOpacity>
          <Text style={styles.controlLabel}>Speaker</Text>
        </View>

        {/* End */}
        <View style={styles.controlItem}>
          <TouchableOpacity
            style={[styles.controlButton, styles.endButton]}
            activeOpacity={0.7}
            onPress={handleEnd}
          >
            <Ionicons name="stop" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.controlLabel}>End</Text>
        </View>
      </View>

      <Modal visible={showReview} animationType="slide">
        <ReviewScreen
          expert={expert}
          onClose={() => setShowReview(false)}
          onSubmit={() => {
            setShowReview(false);
            navigation.popToTop();
          }}
        />
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 40,
  },
  expertName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: '#394347',
    textAlign: 'center',
    marginBottom: 8,
  },
  confidentialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 40,
  },
  confidentialText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#667C85',
  },
  photoContainer: {
    marginBottom: 28,
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 20,
  },
  timerValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 36,
    color: '#394347',
  },
  timerLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: '#667C85',
  },
  extendButton: {
    borderWidth: 1,
    borderColor: '#00A1E5',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginBottom: 60,
  },
  extendButtonText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: '#00A1E5',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 32,
  },
  controlItem: {
    alignItems: 'center',
    gap: 8,
  },
  controlButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  endButton: {
    backgroundColor: '#EF4444',
  },
  controlLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: '#667C85',
  },
});

export default CallScreen;
