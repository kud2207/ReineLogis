import { Tabs } from "expo-router";
import React from "react";
import { View, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const COLORS = {
  primary: "#F28749", // Orange
  background: "#F1F5F9",
};

export default function OwnerLayout() {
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
      {/* ✅ 1er onglet : Biens */}
      <Tabs.Screen
        name="properties"
        options={{
          title: "Biens",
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

      {/* ✅ 2ème onglet : Demandes */}
      <Tabs.Screen
        name="applications"
        options={{
          title: "Demandes",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="people"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />

      {/* ✅ CENTRE : Dashboard (position 3 sur 5) */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, styles.centerIcon, focused && styles.activeIconCenter]}>
              <MaterialIcons
                name="dashboard"
                size={30}
                color={focused ? "#fff" : "black"}
              />
            </View>
          ),
        }}
      />

      {/* ✅ 4ème onglet : Paiements */}
      <Tabs.Screen
        name="payments"
        options={{
          title: "Paiements",
          tabBarIcon: ({ focused, color }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <MaterialIcons
                name="payments"
                size={25}
                color={focused ? "#fff" : color}
              />
            </View>
          ),
        }}
      />

      {/* ✅ 5ème onglet : Profil */}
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

      {/* ✅ CACHER SEULEMENT add-property */}
      <Tabs.Screen
        name="add-property"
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
    height: 75,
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

  // ✅ Style spécial pour l'icône CENTRALE (Dashboard)
  centerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFF3E8",
    marginTop: -20,
    borderWidth: 3,
    borderColor: "black",
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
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
      height: 4,
    },
  },

  activeIconCenter: {
    backgroundColor: COLORS.primary,
    width: 65,
    height: 65,
    borderRadius: 32.5,
    marginTop: -25,
    borderWidth: 0,
    elevation: 10,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  label: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 4,
  },
});