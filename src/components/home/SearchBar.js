import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

const SearchBar = ({ placeholder = "Tell us what's bothering you?" }) => (
  <View style={styles.box}>
    <Ionicons name="search" size={18} color={colors.subText} />
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor={colors.subText}
    />
  </View>
);

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: colors.text,
    paddingVertical: 16,
    height: 22,
    letterSpacing: 1,
  },
});

export default SearchBar;
