import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  Pressable,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import houses from '@/src/consts/houses';

const { width } = Dimensions.get('screen');

export default function DetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const houseId = params.id as string;

  const house = useMemo(() => {
    return houses.find((h) => h.id === houseId);
  }, [houseId]);

  if (!house) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <MaterialIcons name="error-outline" size={60} color={COLORS.grey} />
          <Text style={styles.notFoundText}>Bien introuvable</Text>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>Retour</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const formatPrice = (price: number | undefined) => {
    if (!price) return '0';
    return price.toLocaleString('fr-FR');
  };

  return (
    <View style={styles.container}>
      {/* ✅ StatusBar transparent qui se superpose à l'image */}
      <StatusBar 
        backgroundColor="transparent" 
        translucent 
        barStyle="light-content" 
      />
      
      {/* ✅ SafeAreaView sans edges pour que le contenu monte tout en haut */}
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Image Section - commence tout en haut */}
          <View style={styles.imageBox}>
            <Image source={house.image} style={styles.image} />

            {/* Back Button - avec padding pour le StatusBar */}
            <Pressable style={styles.backButton} onPress={() => router.back()}>
              <MaterialIcons name="arrow-back-ios" size={24} color="#fff" />
            </Pressable>

            {/* Favorite Button */}
            <Pressable style={styles.favoriteButton}>
              <MaterialIcons name="favorite-border" size={24} color="#fff" />
            </Pressable>

            {/* Tag */}
            <View style={styles.tag}>
              <Text style={styles.tagText}>
                {house.status === 'rent' ? 'À Louer' : 'À Vendre'}
              </Text>
            </View>
          </View>

          {/* Content Section */}
          <View style={styles.content}>
            {/* Title and Price */}
            <View style={styles.header}>
              <View style={styles.titleContainer}>
                <Text style={styles.title}>{house.title}</Text>
                <Text style={styles.location}>{house.location}</Text>
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.price}>{formatPrice(house.price)} FCFA</Text>
                <Text style={styles.priceSuffix}>
                  {house.status === 'rent' ? '/mois' : ''}
                </Text>
              </View>
            </View>

            {/* Facilities */}
            <View style={styles.facilities}>
              {house.beds > 0 && (
                <View style={styles.facility}>
                  <MaterialIcons name="bed" size={20} color={COLORS.dark} />
                  <Text style={styles.facilityText}>{house.beds} Chambres</Text>
                </View>
              )}
              {house.baths > 0 && (
                <View style={styles.facility}>
                  <MaterialIcons name="bathtub" size={20} color={COLORS.dark} />
                  <Text style={styles.facilityText}>{house.baths} Salles de bain</Text>
                </View>
              )}
              <View style={styles.facility}>
                <MaterialIcons name="square-foot" size={20} color={COLORS.dark} />
                <Text style={styles.facilityText}>{house.area} m²</Text>
              </View>
            </View>

            {/* Description */}
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{house.details}</Text>

            {/* Amenities */}
            {house.amenities && house.amenities.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Équipements</Text>
                <View style={styles.amenitiesContainer}>
                  {house.amenities.map((amenity, index) => (
                    <View key={index} style={styles.amenityChip}>
                      <MaterialIcons name="check-circle" size={16} color={COLORS.blue} />
                      <Text style={styles.amenityText}>{amenity}</Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            {/* Owner Info */}
            <Text style={styles.sectionTitle}>Propriétaire</Text>
            <View style={styles.ownerCard}>
              <View style={styles.ownerAvatar}>
                <MaterialIcons name="person" size={30} color={COLORS.white} />
              </View>
              <View style={styles.ownerInfo}>
                <Text style={styles.ownerName}>{house.ownerName}</Text>
                <Text style={styles.ownerPhone}>{house.ownerPhone}</Text>
              </View>
              <Pressable style={styles.callButton}>
                <MaterialIcons name="call" size={24} color={COLORS.blue} />
              </Pressable>
            </View>

            {/* Spacer for footer */}
            <View style={{ height: 100 }} />
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerPrice}>{formatPrice(house.price)} FCFA</Text>
          <Text style={styles.footerLabel}>
            {house.status === 'rent' ? 'Loyer mensuel' : 'Prix total'}
          </Text>
        </View>
        <Pressable
          style={styles.offerButton}
          onPress={() =>
            router.push({
              pathname: '/schedule-visit',
              params: {
                title: house.title,
                location: house.location,
              },
            })
          }
        >
          <MaterialIcons name="event" size={20} color={COLORS.white} />
          <Text style={styles.offerButtonText}>Visiter</Text>
        </Pressable>
        <Pressable style={styles.sellerButton} onPress={() => router.push('/chat')}>
          <MaterialIcons name="chat" size={24} color={COLORS.dark} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  safeArea: { flex: 1 },
  notFound: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  notFoundText: { fontSize: 18, color: COLORS.grey, marginTop: 15 },
  backBtn: {
    marginTop: 20,
    paddingHorizontal: 25,
    paddingVertical: 12,
    backgroundColor: COLORS.dark,
    borderRadius: 15,
  },
  backBtnText: { color: COLORS.white, fontWeight: '600' },
  imageBox: {
    margin: 20,
    marginTop: 10,
    height: 300,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  image: { width: '100%', height: '100%' },
  backButton: {
    position: 'absolute',
    // ✅ Padding top pour compenser le StatusBar
    top: 50,
    left: 20,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  favoriteButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tag: {
    position: 'absolute',
    top: 110,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  tagText: { color: COLORS.white, fontSize: 13, fontWeight: '600' },
  content: { paddingHorizontal: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 10,
  },
  titleContainer: { flex: 1, marginRight: 10 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark, marginBottom: 5 },
  location: { fontSize: 15, color: COLORS.grey },
  priceContainer: { alignItems: 'flex-end' },
  price: { fontSize: 20, fontWeight: 'bold', color: COLORS.blue },
  priceSuffix: { fontSize: 12, color: COLORS.grey },
  facilities: {
    flexDirection: 'row',
    marginTop: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
    flexWrap: 'wrap',
  },
  facility: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 8,
    gap: 8,
  },
  facilityText: { fontSize: 14, color: COLORS.dark, fontWeight: '500' },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 20,
    marginBottom: 10,
  },
  description: { fontSize: 15, color: COLORS.grey, lineHeight: 22 },
  amenitiesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  amenityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.light,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
  },
  amenityText: { fontSize: 13, color: COLORS.dark },
  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.light,
    padding: 15,
    borderRadius: 15,
  },
  ownerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  ownerInfo: { flex: 1 },
  ownerName: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark },
  ownerPhone: { fontSize: 13, color: COLORS.grey, marginTop: 2 },
  callButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 25, // ✅ Espace pour le safe area du bas
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: COLORS.light,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  footerPrice: { fontSize: 18, fontWeight: 'bold', color: COLORS.blue },
  footerLabel: { fontSize: 12, color: COLORS.grey },
  offerButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.dark,
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 15,
    gap: 8,
  },
  offerButtonText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  sellerButton: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
});