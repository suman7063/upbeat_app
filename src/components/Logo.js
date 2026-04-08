import React from 'react';
import { Image, StyleSheet } from 'react-native';

const Logo = () => (
  <Image
    source={require('../../assets/logo/logo.jpeg')}
    style={styles.logo}
    resizeMode="contain"
  />
);

const styles = StyleSheet.create({
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 12,
  },
});

export default Logo;
