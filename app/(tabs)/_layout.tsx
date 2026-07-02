import { Tabs } from 'expo-router';
import React, { useRef } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Animated, Pressable, View, StyleSheet } from 'react-native';
import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type IconName = keyof typeof MaterialIcons.glyphMap;

// Icône animée
function AnimatedTabIcon({
  name,
  focused,
  color,
}: {
  name: IconName;
  focused: boolean;
  color: string;
}) {
  const scale = useRef(new Animated.Value(focused ? 1 : 0.9)).current;

  React.useEffect(() => {
    Animated.spring(scale, {
      toValue: focused ? 1.08 : 0.9,
      useNativeDriver: true,
      friction: 6,
      tension: 100,
    }).start();
  }, [focused]);

  const backgroundColor = focused ? `${color}22` : 'transparent';

  return (
    <Animated.View style={[styles.iconWrapper, { backgroundColor, transform: [{ scale }] }]}>
      <MaterialIcons name={name} size={28} color={color} />
    </Animated.View>
  );
}

// Bouton d'onglet avec effet de "press"
function AnimatedTabButton(props: any) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.85, useNativeDriver: true, speed: 50 }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 4 }).start();
  };

  return (
    <Pressable
      {...props}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      android_ripple={{ color: 'transparent' }}
      style={({ pressed }) => [{ flex: 1 }]}>
      <Animated.View style={[styles.buttonInner, { transform: [{ scale }] }]}>
        {props.children}
      </Animated.View>
    </Pressable>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const tint = Colors[colorScheme ?? 'light'].tint;
  const inactive = colorScheme === 'dark' ? '#8E8E93' : '#A0A0A5';

  // Seulement 3 tabs maintenant
  const tabs: { name: string; title: string; icon: IconName }[] = [
    { name: 'index', title: 'Home', icon: 'home' },
    { name: 'explore', title: 'Explore', icon: 'map' },
    { name: 'saved', title: 'Saved', icon: 'favorite' },
  ];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: tint,
        tabBarInactiveTintColor: inactive,
        headerShown: false,
        tabBarButton: (props) => <AnimatedTabButton {...props} />,
        tabBarLabelStyle: styles.label,
        tabBarStyle: [
          styles.tabBar,
          { backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#FFFFFF' },
        ],
      }}>
      {tabs.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ focused, color }) => (
              <AnimatedTabIcon name={icon} focused={focused} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 0,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    height: 64,
    paddingBottom: 10,
    paddingTop: 8,
    position: 'absolute',
    bottom: 15,
    left: 15,
    right: 15,
    borderRadius: 24,
  },
  buttonInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 48,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});