import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import houses from "@/src/consts/houses";

// 1. Centralisation des types et couleurs pour la légende et les marqueurs
const PROPERTY_TYPES = [
  { label: "Villa", type: "villa", color: "#2563EB", icon: "villa" },
  { label: "Appartement", type: "appartement", color: "#10B981", icon: "apartment" },
  { label: "Studio", type: "studio", color: "#F59E0B", icon: "home" },
  { label: "Duplex", type: "duplex", color: "#8B5CF6", icon: "holiday-village" },
  { label: "Terrain", type: "terrain", color: "#16A34A", icon: "landscape" },
  { label: "À Vendre", type: "sale", color: "#EF4444", icon: "sell" },
];

export default function Explore() {
  const router = useRouter();

  const getMarkerColor = (house: any) => {
    if (house.status === "sale") return "#EF4444";
    const found = PROPERTY_TYPES.find((t) => t.type === house.type);
    return found ? found.color : "#64748B";
  };

  const getMarkerIcon = (house: any): any => {
    const found = PROPERTY_TYPES.find((t) => t.type === house.type);
    return found ? found.icon : "home";
  };

  const formatPrice = (price: number) => {
    if (price >= 1000000) return `${(price / 1000000).toFixed(1)}M`;
    return `${Math.round(price / 1000)}K`;
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 4.05,
          longitude: 9.75,
          latitudeDelta: 2.5,
          longitudeDelta: 2.5,
        }}
      >
        {houses.map((house) => (
          <Marker
            key={house.id}
            coordinate={{ latitude: house.latitude, longitude: house.longitude }}
            onPress={() => router.push({ pathname: "/details", params: { id: house.id } })}
          >
            <View style={styles.markerContainer}>
              {/* Petit badge de prix au dessus */}
              <View style={styles.priceTag}>
                <Text style={styles.priceText}>{formatPrice(house.price)}</Text>
              </View>

              {/* Cercle Complet et Simple */}
              <View style={[styles.markerCircle, { backgroundColor: getMarkerColor(house) }]}>
                <MaterialIcons name={getMarkerIcon(house)} size={18} color="#FFF" />
              </View>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* --- LÉGENDE FLOTTANTE --- */}
      <View style={styles.legendContainer}>
        <Text style={styles.legendTitle}>Légende</Text>
        {PROPERTY_TYPES.map((item) => (
          <View key={item.type} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  // Style du Marqueur sur la carte
  markerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  priceTag: {
    backgroundColor: "#FFF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: "#EEE",
    elevation: 3,
  },
  priceText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#000",
  },
  markerCircle: {
    width: 36, // Plus petit pour être élégant
    height: 36,
    borderRadius: 18, // Parfaitement rond
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  // Style de la Légende
  legendContainer: {
    position: "absolute",
    top: 50,
    left: 15,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    padding: 12,
    borderRadius: 15,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    width: 140,
  },
  legendTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
    textTransform: "uppercase",
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  legendText: {
    fontSize: 11,
    color: "#555",
    fontWeight: "500",
  },
});