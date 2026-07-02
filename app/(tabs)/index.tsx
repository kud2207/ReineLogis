import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Dimensions,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import houses from '@/src/consts/houses';

const { width } = Dimensions.get('screen');

const HomeScreen = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('Rent');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const categories = ['Rent', 'Sale', 'Land', 'Apartment'];

  const Card = ({ house }: any) => (
    <Pressable
      onPress={() =>
        router.push({
          pathname: '/details',
          params: {
            title: house.title,
            location: house.location,
            price: house.price || '$5,430',
            beds: house.beds || '5',
            baths: house.baths || '3',
            area: house.area || '1239m',
            details: house.details,
            image: house.image,
          },
        })
      }
      style={({ pressed }) => [style.card, { opacity: pressed ? 0.8 : 1 }]}
    >
      <View style={style.cardImageContainer}>
        <Image source={house.image} style={style.cardImage} />
        <View style={style.tag}>
          <Text style={style.tagText}>Open For {selectedCategory}</Text>
        </View>
        <Pressable style={style.heartButton}>
          <MaterialIcons name="favorite-border" size={20} color="#fff" />
        </Pressable>
      </View>

      <View style={style.cardContent}>
        <View style={style.cardHeader}>
          <Text style={style.cardTitle} numberOfLines={1}>{house.title}</Text>
          <Text style={style.cardPrice}>{house.price || '$5,430'}</Text>
        </View>
        <Text style={style.cardLocation} numberOfLines={1}>{house.location}</Text>
        <View style={style.facilities}>
          <View style={style.facility}>
            <MaterialIcons name="bed" size={16} color={COLORS.grey} />
            <Text style={style.facilityText}>{house.beds || '5'} Beds</Text>
          </View>
          <View style={style.facility}>
            <MaterialIcons name="bathtub" size={16} color={COLORS.grey} />
            <Text style={style.facilityText}>{house.baths || '3'} Bath</Text>
          </View>
          <View style={style.facility}>
            <MaterialIcons name="square-foot" size={16} color={COLORS.grey} />
            <Text style={style.facilityText}>{house.area || '1239m'}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={style.container} edges={['top']}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

      {/* Header */}
      <View style={style.header}>
        <View>
          <Text style={style.greeting}>Find Your New</Text>
          <Text style={style.appTitle}>Reine Logis</Text>
        </View>
        <View style={style.headerRight}>
          <Pressable style={style.iconButton}>
            <MaterialIcons name="notifications-none" size={24} color={COLORS.dark} />
          </Pressable>

          {/* FIX IMAGE PROFIL : Pressable bien configuré avec overflow hidden */}
          <Pressable
            onPress={() => setShowProfileModal(true)}
            style={({ pressed }) => [
              style.profilePressable,
              { opacity: pressed ? 0.7 : 1 }
            ]}
          >
            <Image
              source={require('@/src/assets/person.jpg')}
              style={style.profileImage}
            />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={style.searchContainer}>
          <View style={style.searchBox}>
            <MaterialIcons name="search" size={24} color={COLORS.grey} />
            <TextInput
              placeholder="Find Your New Apartment, house, land and more..."
              placeholderTextColor={COLORS.grey}
              style={style.searchInput}
            />
            <Pressable style={style.filterButton}>
              <MaterialIcons name="tune" size={24} color={COLORS.dark} />
            </Pressable>
          </View>
        </View>

        {/* Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={style.categoriesContainer}>
          {categories.map((category, index) => (
            <Pressable
              key={index}
              onPress={() => setSelectedCategory(category)}
              style={[style.categoryButton, selectedCategory === category && style.categoryButtonActive]}
            >
              <Text style={[style.categoryText, selectedCategory === category && style.categoryTextActive]}>
                {category}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Popular Places Section */}
        <View style={style.sectionHeader}>
          <Text style={style.sectionTitle}>Popular Places</Text>
          <Pressable><Text style={style.viewAll}>View All</Text></Pressable>
        </View>

        {/* Property List */}
        <View style={style.listContent}>
          {houses.map((house, index) => (
            <Card key={index} house={house} />
          ))}
        </View>
      </ScrollView>

      {/* Profile Modal */}
      <Modal visible={showProfileModal} transparent animationType="slide" onRequestClose={() => setShowProfileModal(false)}>
        <Pressable style={style.modalOverlay} onPress={() => setShowProfileModal(false)}>
          <Pressable style={style.modalContent} onPress={() => { }}>
            <Pressable style={style.modalCloseButton} onPress={() => setShowProfileModal(false)}>
              <MaterialIcons name="close" size={24} color={COLORS.dark} />
            </Pressable>

            <View style={style.modalHeader}>
              <Image source={require('@/src/assets/person.jpg')} style={style.modalProfileImage} />
              <Text style={style.modalName}>John Doe</Text>
              <Text style={style.modalEmail}>john.doe@example.com</Text>
            </View>

            <View style={style.modalMenu}>
              <Pressable style={style.modalMenuItem} onPress={() => { setShowProfileModal(false); router.push('/profile'); }}>
                <MaterialIcons name="person" size={24} color={COLORS.dark} />
                <Text style={style.modalMenuText}>My Profile</Text>
                <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
              </Pressable>
              <Pressable style={style.modalMenuItem}>
                <MaterialIcons name="settings" size={24} color={COLORS.dark} />
                <Text style={style.modalMenuText}>Settings</Text>
                <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
              </Pressable>
              <Pressable
                style={style.modalMenuItem}
                onPress={() => {
                  setShowProfileModal(false);  
                  router.replace('/login');    
                }}
              >
                <MaterialIcons name="logout" size={24} color={COLORS.red} />
                <Text style={[style.modalMenuText, { color: COLORS.red }]}>Logout</Text>
              </Pressable>
            </View>
          </Pressable> 
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontSize: 14, color: COLORS.grey },
  appTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.dark },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.light, justifyContent: 'center', alignItems: 'center' },

  // FIX PROFIL : Styles pour le cercle parfait et le touch
  profilePressable: { width: 45, height: 45, borderRadius: 22.5, overflow: 'hidden' },
  profileImage: { width: '100%', height: '100%' },

  searchContainer: { paddingHorizontal: 20, marginBottom: 15 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.light, borderRadius: 15, paddingHorizontal: 15, height: 55, gap: 10 },
  searchInput: { flex: 1, fontSize: 15, color: COLORS.dark },
  filterButton: { padding: 5 },
  categoriesContainer: { paddingHorizontal: 20, marginBottom: 20, gap: 10 },
  categoryButton: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 25, backgroundColor: COLORS.light, marginRight: 10 },
  categoryButtonActive: { backgroundColor: COLORS.dark },
  categoryText: { fontSize: 14, fontWeight: '600', color: COLORS.grey },
  categoryTextActive: { color: COLORS.white },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
  viewAll: { fontSize: 14, color: COLORS.blue, fontWeight: '600' },
  listContent: { paddingHorizontal: 20, paddingBottom: 20, gap: 20 },
  card: { backgroundColor: COLORS.white, borderRadius: 20, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardImageContainer: { position: 'relative' },
  cardImage: { width: '100%', height: 200 },
  tag: { position: 'absolute', top: 15, left: 15, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  tagText: { color: COLORS.white, fontSize: 12, fontWeight: '600' },
  heartButton: { position: 'absolute', top: 15, right: 15, width: 35, height: 35, borderRadius: 17.5, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  cardContent: { padding: 15 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark, flex: 1 },
  cardPrice: { fontSize: 16, fontWeight: 'bold', color: COLORS.blue },
  cardLocation: { fontSize: 13, color: COLORS.grey, marginBottom: 10 },
  facilities: { flexDirection: 'row', gap: 15 },
  facility: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  facilityText: { fontSize: 12, color: COLORS.grey },

  // Modal styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: COLORS.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20, paddingBottom: 40 },
  modalCloseButton: { position: 'absolute', top: 20, right: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.light, justifyContent: 'center', alignItems: 'center' },
  modalHeader: { alignItems: 'center', marginTop: 20, marginBottom: 30 },
  modalProfileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  modalName: { fontSize: 24, fontWeight: 'bold', color: COLORS.dark, marginBottom: 5 },
  modalEmail: { fontSize: 16, color: COLORS.grey },
  modalMenu: { gap: 5 },
  modalMenuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 10, borderRadius: 10, gap: 15 },
  modalMenuText: { flex: 1, fontSize: 16, color: COLORS.dark },
});

export default HomeScreen;