import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const SocialLogin = () => (
  <>
    <View style={styles.dividerRow}>
      <View style={styles.divider} />
      <Text style={styles.orText}>OR</Text>
      <View style={styles.divider} />
    </View>

    <View style={styles.socialRow}>
      <TouchableOpacity style={styles.socialBtn}>
        <Image
          source={require('../../../assets/logo/google.png')}
          style={styles.socialImg}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <TouchableOpacity style={styles.socialBtn}>
        <Image
          source={require('../../../assets/logo/apple-logo.png')}
          style={styles.socialImg}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  </>
);

const styles = StyleSheet.create({
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 24 },
  divider: { flex: 1, height: 1, backgroundColor: colors.border },
  orText: { marginHorizontal: 12, color: colors.subText, fontSize: 13 },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 18,
  },
  socialBtn: {
    width: 64,
    height: 56,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialImg: { width: 28, height: 28 },
});

export default SocialLogin;
