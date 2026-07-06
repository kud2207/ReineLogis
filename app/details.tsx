import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';

const { width } = Dimensions.get('screen');

export default function DetailsScreen() {
  const router = useRouter();
  const house = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Section */}
        <View style={styles.imageBox}>
          <Image
            source={
              house.image
                ? { uri: house.image }
                : require('@/src/assets/house1.jpg')
            }
            style={styles.image}
          />

          {/* Back Button */}
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}>
            <MaterialIcons name="arrow-back-ios" size={24} color="#fff" />
          </Pressable>

          {/* Favorite Button */}
          <Pressable style={styles.favoriteButton}>
            <MaterialIcons name="favorite-border" size={24} color="#fff" />
          </Pressable>

          {/* Tag */}
          <View style={styles.tag}>
            <Text style={styles.tagText}>Open For Sale</Text>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.content}>
          {/* Title and Price */}
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{house.title || '11507 Morrow ST'}</Text>
              <Text style={styles.location}>{house.location || 'Austin, TX'}</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{house.price || '$5,430'}</Text>
            </View>
          </View>

          {/* Facilities */}
          <View style={styles.facilities}>
            <View style={styles.facility}>
              <MaterialIcons name="bed" size={20} color={COLORS.dark} />
              <Text style={styles.facilityText}>{house.beds || '5'} Beds</Text>
            </View>
            <View style={styles.facility}>
              <MaterialIcons name="bathtub" size={20} color={COLORS.dark} />
              <Text style={styles.facilityText}>{house.baths || '3'} Bath</Text>
            </View>
            <View style={styles.facility}>
              <MaterialIcons name="square-foot" size={20} color={COLORS.dark} />
              <Text style={styles.facilityText}>{house.area || '1239m'}</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>Residence</Text>
          <Text style={styles.description}>
            {house.details || 'Beautiful single family home with modern amenities, spacious rooms, and a lovely garden. Perfect for families looking for comfort and style.'}
          </Text>

          {/* Spacer for footer */}
          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerPrice}>{house.price || '$5,430'}</Text>
          <Text style={styles.footerLabel}>Total Price</Text>
        </View>
        <Pressable
          style={styles.offerButton}
          onPress={() => router.push({
            pathname: '/schedule-visit',
            params: {
              title: house.title,
              location: house.location,
            }
          })}
        >
          <MaterialIcons name="event" size={20} color={COLORS.white} />
          <Text style={styles.offerButtonText}>Visiter</Text>
        </Pressable>
        <Pressable
          style={styles.sellerButton}
          onPress={() => router.push('/chat')}
        >
          <MaterialIcons name="chat" size={24} color={COLORS.dark} />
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
  imageBox: {
    margin: 20,
    height: 380,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 20,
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
    top: 20,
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
    top: 80,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  tagText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 10,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  location: {
    fontSize: 15,
    color: COLORS.grey,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.blue,
  },
  facilities: {
    flexDirection: 'row',
    marginTop: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  facility: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 25,
    gap: 8,
  },
  facilityText: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: COLORS.grey,
    lineHeight: 22,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingVertical: 15,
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
  footerPrice: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.blue,
  },
  footerLabel: {
    fontSize: 12,
    color: COLORS.grey,
  },
  offerButton: {
    flex: 1,
    backgroundColor: COLORS.dark,
    borderRadius: 15,
    paddingVertical: 15,
    alignItems: 'center',
    marginHorizontal: 15,
  },
  offerButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  sellerButton: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
});