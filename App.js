import React, { useEffect } from 'react';
import { Text, TextInput } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import LoginScreen from './src/screens/LoginScreen';
import OtpScreen from './src/screens/OtpScreen';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import HomeScreen from './src/screens/HomeScreen';
import ConsultScreen from './src/screens/ConsultScreen';
import BookNowScreen from './src/screens/BookNowScreen';
import PaymentSuccessScreen from './src/screens/PaymentSuccessScreen';
import SlotScreen from './src/screens/SlotScreen';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator();

// Apply Inter globally to all Text and TextInput
const defaultTextStyle = Text.defaultProps || {};
Text.defaultProps = { ...defaultTextStyle, style: [{ fontFamily: 'Inter_400Regular' }, defaultTextStyle.style] };
const defaultInputStyle = TextInput.defaultProps || {};
TextInput.defaultProps = { ...defaultInputStyle, style: [{ fontFamily: 'Inter_400Regular' }, defaultInputStyle.style] };

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Otp" component={OtpScreen} />
          <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Consult" component={ConsultScreen} />
          <Stack.Screen
            name="BookNow"
            component={BookNowScreen}
            options={{
              presentation: 'formSheet',
              sheetCornerRadius: 24,
              sheetInitialDetentIndex: 0,
              sheetDetents: ['fitToContents'],
              contentStyle: { backgroundColor: '#fff' },
            }}
          />
          <Stack.Screen
            name="SlotSelection"
            component={SlotScreen}
            options={{
              presentation: 'formSheet',
              sheetCornerRadius: 24,
              sheetInitialDetentIndex: 0,
              sheetDetents: ['fitToContents'],
              contentStyle: { backgroundColor: '#fff' },
            }}
          />
          <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
