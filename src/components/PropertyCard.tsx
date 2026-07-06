import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Property } from '@/src/types/property';
import { formatPrice } from '@/src/utils/format';
import COLORS from '@/src/consts/color';

interface PropertyCardProps {
  property: Property;
  horizontal?: boolean;
}

export default function PropertyCard({ property, horizontal = false }: PropertyCardProps) {
  const router = useRouter();

  return (
    <Pressable
      style={[styles.card, horizontal && styles.horizontalCard]}
      onPress={() =>
        router.push({
          pathname: '/details',
          params: {
            id: property.id,
            title: property.title,
            location: `${property.neighborhood}, ${property.city}`,
            price: formatPrice(property.price),
            beds: property.bedrooms,
            baths: property.bathrooms,
            area: property.area,
            details: property.description,
            image: property.images[0],
          },
        })
      }
    >
      <View style={styles.imageContainer}>
    <Image
  source={{ uri: property.images[0] }}
  style={styles.image}
/>
        <View style={styles.tag}>
          <Text style={styles.tagText}>
            {property.status === 'rent' ? 'À Louer' : 'À Vendre'}
          </Text>
        </View>
        <Pressable style={styles.heartButton}>
          <MaterialIcons name="favorite-border" size={20} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>{property.title}</Text>
          <Text style={styles.price}>{formatPrice(property.price)}</Text>
        </View>
        <Text style={styles.location} numberOfLines={1}>
          {property.neighborhood}, {property.city}
        </Text>
        <View style={styles.facilities}>
          {property.bedrooms > 0 && (
            <View style={styles.facility}>
              <MaterialIcons name="bed" size={16} color={COLORS.grey} />
              <Text style={styles.facilityText}>{property.bedrooms}</Text>
            </View>
          )}
          {property.bathrooms > 0 && (
            <View style={styles.facility}>
              <MaterialIcons name="bathtub" size={16} color={COLORS.grey} />
              <Text style={styles.facilityText}>{property.bathrooms}</Text>
            </View>
          )}
          <View style={styles.facility}>
            <MaterialIcons name="square-foot" size={16} color={COLORS.grey} />
            <Text style={styles.facilityText}>{property.area}m²</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  horizontalCard: {
    width: 280,
    marginRight: 15,
    marginBottom: 0,
  },
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 200 },
  tag: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tagText: { color: COLORS.white, fontSize: 12, fontWeight: '600' },
  heartButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: { padding: 15 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  title: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark, flex: 1 },
  price: { fontSize: 16, fontWeight: 'bold', color: COLORS.blue },
  location: { fontSize: 13, color: COLORS.grey, marginBottom: 10 },
  facilities: { flexDirection: 'row', gap: 15 },
  facility: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  facilityText: { fontSize: 12, color: COLORS.grey },
});