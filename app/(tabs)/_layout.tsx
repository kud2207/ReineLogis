import { Tabs } from "expo-router";
import React from "react";
import { View, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const COLORS = {
  primary: "#2563EB",
  background: "#F1F5F9",
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarShowLabel: true,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "#64748B",

        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: styles.label,
      }}
    >

      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="home"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />


      <Tabs.Screen
        name="explore"
        options={{
          title: "Explorer",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="explore"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />


      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="chat"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />


      <Tabs.Screen
        name="saved"
        options={{
          title: "Favoris",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="favorite"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />


      {/* Profil reste visible */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="person"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />


      {/* Onboarding supprimé */}
      <Tabs.Screen
        name="onboarding"
        options={{
          href: null,
        }}
      />

    </Tabs>
  );
}


const styles = StyleSheet.create({

  tabBar: {

    position: "absolute",

    left: 16,
    right: 16,

    bottom: 0,

    height: 68,

    backgroundColor: "#FFFFFF",

    borderRadius: 25,

    borderTopWidth: 0,


    elevation: 15,

    shadowColor: "#000",

    shadowOpacity: 0.15,

    shadowRadius: 12,

    shadowOffset: {
      width: 0,
      height: 6,
    },


    paddingTop: 6,
    paddingBottom: 6,

  },


  iconContainer: {

    width: 44,
    height: 44,

    borderRadius: 22,

    justifyContent: "center",

    alignItems: "center",

  },


  activeIcon: {

    backgroundColor: COLORS.primary,

    width: 54,
    height: 54,

    borderRadius: 27,

    marginTop: -25,


    elevation: 8,

    shadowColor: COLORS.primary,

    shadowOpacity: 0.35,

    shadowRadius: 8,

    shadowOffset: {
      width: 0,
      height: 4
    }

  },


  label: {

    fontSize: 10,

    fontWeight: "600",

    marginTop: 4,

  },

});