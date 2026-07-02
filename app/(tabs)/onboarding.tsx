import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  Pressable,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      {/* Onboarding Image */}
      <Image
        source={require('@/src/assets/onboardImage.jpg')}
        style={styles.image}
      />

      {/* Indicator container */}
      <View style={styles.indicatorContainer}>
        <View style={styles.indicator} />
        <View style={styles.indicator} />
        <View style={[styles.indicator, styles.indicatorActive]} />
      </View>

      {/* Title and text container */}
      <View style={styles.textContainer}>
        <View>
          <Text style={styles.title}>Find your</Text>
          <Text style={styles.title}>sweet home</Text>
        </View>

        <View style={styles.subtitleContainer}>
          <Text style={styles.subtitle}>
            Schedule visits in just a few clicks
          </Text>
          <Text style={styles.subtitle}>
            Visit in just a few clicks
          </Text>
        </View>
      </View>

      {/* Button container */}
      <View style={styles.buttonContainer}>
        <Pressable
          style={styles.button}
          onPress={() => router.replace('/signup' as any)}>
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  image: {
    height: 420,
    width: '100%',
    borderBottomLeftRadius: 100,
  },
  indicatorContainer: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 20,
  },
  indicator: {
    height: 3,
    width: 30,
    backgroundColor: COLORS.grey,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  indicatorActive: {
    backgroundColor: COLORS.dark,
  },
  textContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  subtitleContainer: {
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.grey,
    lineHeight: 24,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  button: {
    height: 60,
    backgroundColor: COLORS.dark,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});