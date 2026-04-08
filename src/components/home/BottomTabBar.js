import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../theme/colors';

const LEFT_TABS = [
  { name: 'Home', icon: 'home' },
  { name: 'Community', icon: 'people' },
];

const RIGHT_TABS = [
  { name: 'Explore', icon: 'compass' },
  { name: 'Goals', icon: 'radio-button-on' },
];

const ROUTES = { Home: 'Home', Community: 'Home', Explore: 'Home', Goals: 'Home' };

const BottomTabBar = ({ active = 'Home' }) => {
  const navigation = useNavigation();

  const go = (name) => {
    const route = ROUTES[name];
    if (route) navigation.navigate(route);
  };

  const renderTab = (t) => {
    const isActive = active === t.name;
    return (
      <TouchableOpacity key={t.name} style={styles.tab} onPress={() => go(t.name)}>
        <Ionicons name={t.icon} size={22} color={isActive ? colors.primary : colors.subText} />
        <Text style={[styles.label, isActive && { color: colors.primary }]}>{t.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.bar}>
      {LEFT_TABS.map(renderTab)}

      <View style={styles.consultWrap}>
        <TouchableOpacity
          style={styles.consultFab}
          onPress={() => navigation.navigate('Consult')}
        >
          <Ionicons name="videocam" size={26} color="#fff" />
        </TouchableOpacity>
        <Text
          style={[styles.consultLabel, active === 'CONSULT' && { color: colors.primary }]}
        >
          CONSULT
        </Text>
      </View>

      {RIGHT_TABS.map(renderTab)}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    paddingTop: 12,
    paddingBottom: 24,
    alignItems: 'center',
  },
  tab: { flex: 1, alignItems: 'center' },
  label: { fontSize: 11, color: colors.subText, marginTop: 2 },
  consultWrap: { flex: 1, alignItems: 'center', marginTop: -28 },
  consultFab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  consultLabel: { fontSize: 11, color: colors.subText, marginTop: 4 },
});

export default BottomTabBar;
