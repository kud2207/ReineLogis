import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { View, Image, Animated, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

function SplashScreen() {
  const fadeAnim = useState(new Animated.Value(0))[0];
  const scaleAnim = useState(new Animated.Value(0.5))[0];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.splashContainer}>
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        }}>
        <Image
          source={require('@/src/assets/LogoReine.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      <Animated.Text
        style={[
          styles.appName,
          {
            opacity: fadeAnim,
          },
        ]}>
        Reine Logis
      </Animated.Text>
    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <>
        <StatusBar style="auto" />

<Stack
  initialRouteName="(auth)"
  screenOptions={{
    headerShown: false,
  }}>
  <Stack.Screen name="(auth)" />

  <Stack.Screen name="(tabs)" />

  <Stack.Screen
    name="details"
    options={{
      headerShown: true,
      title: 'Details',
    }}
  />

  <Stack.Screen
    name="profile"
    options={{
      headerShown: true,
      title: 'Profile',
    }}
  />

  <Stack.Screen
    name="modal"
    options={{
      presentation: 'modal',
      title: 'Modal',
    }}
  />
</Stack>
      </>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  logo: {
    width: 170,
    height: 170,
  },
  appName: {
    marginTop: 20,
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
  },
});