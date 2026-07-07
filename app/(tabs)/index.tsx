import React, { useState, useEffect, useMemo } from 'react';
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
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import houses from '@/src/consts/houses';
import { AuthService } from '@/src/services/auth.service';

const { width } = Dimensions.get('screen');

// ✅ Types de biens disponibles
const PROPERTY_TYPES = [
  { id: 'all', label: 'Tous', icon: 'apps' },
  { id: 'studio', label: 'Studio', icon: 'hotel' },
  { id: 'appartement', label: 'Appartement', icon: 'apartment' },
  { id: 'duplex', label: 'Duplex', icon: 'domain' },
  { id: 'villa', label: 'Villa', icon: 'villa' },
];

// ✅ Villes disponibles
const CITIES = ['Douala', 'Yaoundé', 'Buea', 'Kribi', 'Limbé'];

const HomeScreen = () => {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCity, setSelectedCity] = useState('');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // États pour les filtres avancés
  const [priceRange, setPriceRange] = useState({ min: 0, max: 150000000 });
  const [bedsFilter, setBedsFilter] = useState(0);
  const [statusFilter, setStatusFilter] = useState<'all' | 'rent' | 'sale'>('all');
  
  const pulseAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    loadCurrentUser();
    startPulseAnimation();
  }, []);

  const loadCurrentUser = async () => {
    const user = await AuthService.getCurrentUser();
    setCurrentUser(user);
  };

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.5, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    const names = name.trim().split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return name.trim().substring(0, 2).toUpperCase();
  };

  // ✅ FILTRAGE DYNAMIQUE
  const filteredHouses = useMemo(() => {
    return houses.filter((house) => {
      // Filtre par type
      if (selectedType !== 'all' && house.type !== selectedType) return false;
      
      // Filtre par ville
      if (selectedCity && house.city !== selectedCity) return false;
      
      // Filtre par recherche textuelle
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = house.title.toLowerCase().includes(query);
        const matchesLocation = house.location.toLowerCase().includes(query);
        const matchesNeighborhood = house.neighborhood.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation && !matchesNeighborhood) return false;
      }
      
      // Filtre par prix
      if (house.price < priceRange.min || house.price > priceRange.max) return false;
      
      // Filtre par nombre de chambres
      if (bedsFilter > 0 && house.beds < bedsFilter) return false;
      
      // Filtre par statut (rent/sale)
      if (statusFilter !== 'all' && house.status !== statusFilter) return false;
      
      return true;
    });
  }, [selectedType, selectedCity, searchQuery, priceRange, bedsFilter, statusFilter]);

  // ✅ Reset tous les filtres
  const resetFilters = () => {
    setSelectedType('all');
    setSelectedCity('');
    setSearchQuery('');
    setPriceRange({ min: 0, max: 150000000 });
    setBedsFilter(0);
    setStatusFilter('all');
  };

  // ✅ Compter les filtres actifs
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCity) count++;
    if (bedsFilter > 0) count++;
    if (statusFilter !== 'all') count++;
    if (priceRange.min > 0 || priceRange.max < 150000000) count++;
    return count;
  }, [selectedCity, bedsFilter, statusFilter, priceRange]);

  const userName = currentUser?.full_name || 'Utilisateur';
  const userEmail = currentUser?.email || '';
  const userInitials = getInitials(userName);

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return (price / 1000000).toFixed(1).replace('.0', '') + 'M';
    }
    return price.toLocaleString('fr-FR');
  };

  const Card = ({ house }: any) => (
    <Pressable
      onPress={() => router.push({ pathname: '/details', params: { id: house.id } })}
      style={({ pressed }) => [style.card, { opacity: pressed ? 0.8 : 1 }]}
    >
      <View style={style.cardImageContainer}>
        <Image source={house.image} style={style.cardImage} />
        <View style={style.tag}>
          <Text style={style.tagText}>
            {house.status === 'rent' ? 'À Louer' : 'À Vendre'}
          </Text>
        </View>
        <Pressable style={style.heartButton}>
          <MaterialIcons name="favorite-border" size={20} color="#fff" />
        </Pressable>
        {/* Badge type */}
        <View style={style.typeBadge}>
          <MaterialIcons 
            name={PROPERTY_TYPES.find(t => t.id === house.type)?.icon as any || 'home'} 
            size={14} 
            color="#fff" 
          />
          <Text style={style.typeBadgeText}>{house.type}</Text>
        </View>
      </View>

      <View style={style.cardContent}>
        <View style={style.cardHeader}>
          <Text style={style.cardTitle} numberOfLines={1}>{house.title}</Text>
          <Text style={style.cardPrice}>
            {formatPrice(house.price)} FCFA
            {house.status === 'rent' && <Text style={style.priceSuffix}>/mois</Text>}
          </Text>
        </View>
        <Text style={style.cardLocation} numberOfLines={1}>{house.location}</Text>
        <View style={style.facilities}>
          {house.beds > 0 && (
            <View style={style.facility}>
              <MaterialIcons name="bed" size={16} color={COLORS.grey} />
              <Text style={style.facilityText}>{house.beds}</Text>
            </View>
          )}
          {house.baths > 0 && (
            <View style={style.facility}>
              <MaterialIcons name="bathtub" size={16} color={COLORS.grey} />
              <Text style={style.facilityText}>{house.baths}</Text>
            </View>
          )}
          <View style={style.facility}>
            <MaterialIcons name="square-foot" size={16} color={COLORS.grey} />
            <Text style={style.facilityText}>{house.area}m²</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={style.container} edges={['top']}>
      <StatusBar backgroundColor={COLORS.white} barStyle="dark-content" />

{/* Header avec logo */}
<View style={style.header}>
  <View style={style.headerLeft}>
    <Image
      source={require('@/src/assets/LogoReine.png')}
      style={style.headerLogo}
      resizeMode="contain"
    />
    <View>
      <Text style={style.greeting}>Find Your New</Text>
      <Text style={style.appTitle}>Reine Logis</Text>
    </View>
  </View>
  <View style={style.headerRight}>
    <Pressable style={style.iconButton}>
      <MaterialIcons name="notifications-none" size={24} color={COLORS.dark} />
    </Pressable>

    <Pressable
      onPress={() => setShowProfileModal(true)}
      style={({ pressed }) => [style.profilePressable, { opacity: pressed ? 0.7 : 1 }]}
    >
      {currentUser?.avatar_url ? (
        <Image source={{ uri: currentUser.avatar_url }} style={style.profileImage} />
      ) : (
        <View style={style.avatarPlaceholder}>
          <Text style={style.avatarText}>{userInitials}</Text>
        </View>
      )}
      <Animated.View style={[style.onlineIndicator, { opacity: pulseAnim, transform: [{ scale: pulseAnim }] }]} />
    </Pressable>
  </View>
</View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar avec bouton filtre */}
        <View style={style.searchContainer}>
          <View style={style.searchBox}>
            <MaterialIcons name="search" size={24} color={COLORS.grey} />
            <TextInput
              placeholder="Rechercher un bien, quartier..."
              placeholderTextColor={COLORS.grey}
              style={style.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <Pressable style={style.filterButton} onPress={() => setShowFilterModal(true)}>
              <MaterialIcons name="tune" size={24} color={COLORS.dark} />
              {activeFiltersCount > 0 && (
                <View style={style.filterBadge}>
                  <Text style={style.filterBadgeText}>{activeFiltersCount}</Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>

        {/* ✅ Catégories par TYPE DE BIEN */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={style.categoriesContainer}>
          {PROPERTY_TYPES.map((type) => (
            <Pressable
              key={type.id}
              onPress={() => setSelectedType(type.id)}
              style={[style.categoryButton, selectedType === type.id && style.categoryButtonActive]}
            >
              <MaterialIcons 
                name={type.icon as any} 
                size={18} 
                color={selectedType === type.id ? COLORS.white : COLORS.grey} 
              />
              <Text style={[style.categoryText, selectedType === type.id && style.categoryTextActive]}>
                {type.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ✅ Filtres rapides par ville */}
        <View style={style.cityFilterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={style.cityFilter}>
            <Pressable
              onPress={() => setSelectedCity('')}
              style={[style.cityChip, !selectedCity && style.cityChipActive]}
            >
              <Text style={[style.cityChipText, !selectedCity && style.cityChipTextActive]}>
                Toutes les villes
              </Text>
            </Pressable>
            {CITIES.map((city) => (
              <Pressable
                key={city}
                onPress={() => setSelectedCity(city)}
                style={[style.cityChip, selectedCity === city && style.cityChipActive]}
              >
                <Text style={[style.cityChipText, selectedCity === city && style.cityChipTextActive]}>
                  {city}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Résultat */}
        <View style={style.sectionHeader}>
          <Text style={style.sectionTitle}>
            {filteredHouses.length} {filteredHouses.length > 1 ? 'biens' : 'bien'} trouvé{filteredHouses.length > 1 ? 's' : ''}
          </Text>
          {activeFiltersCount > 0 && (
            <Pressable onPress={resetFilters}>
              <Text style={style.resetText}>Réinitialiser</Text>
            </Pressable>
          )}
        </View>

        {/* Liste des biens filtrés */}
        {filteredHouses.length === 0 ? (
          <View style={style.emptyState}>
            <MaterialIcons name="search-off" size={80} color={COLORS.light} />
            <Text style={style.emptyTitle}>Aucun bien trouvé</Text>
            <Text style={style.emptySubtitle}>
              Essayez de modifier vos critères de recherche
            </Text>
            <Pressable style={style.resetButton} onPress={resetFilters}>
              <Text style={style.resetButtonText}>Réinitialiser les filtres</Text>
            </Pressable>
          </View>
        ) : (
          <View style={style.listContent}>
            {filteredHouses.map((house, index) => (
              <Card key={house.id} house={house} />
            ))}
          </View>
        )}
      </ScrollView>

      {/* ✅ MODAL DE FILTRES AVANCÉS */}
      <Modal visible={showFilterModal} transparent animationType="slide">
        <Pressable style={style.modalOverlay} onPress={() => setShowFilterModal(false)}>
          <Pressable style={style.filterModalContent} onPress={() => {}}>
            <View style={style.modalHeader}>
              <Text style={style.modalTitle}>Filtres avancés</Text>
              <Pressable onPress={() => setShowFilterModal(false)}>
                <MaterialIcons name="close" size={24} color={COLORS.dark} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Statut */}
              <Text style={style.filterLabel}>Type de transaction</Text>
              <View style={style.filterRow}>
                {[
                  { id: 'all', label: 'Tous' },
                  { id: 'rent', label: 'Location' },
                  { id: 'sale', label: 'Vente' },
                ].map((item) => (
                  <Pressable
                    key={item.id}
                    style={[style.filterChip, statusFilter === item.id && style.filterChipActive]}
                    onPress={() => setStatusFilter(item.id as any)}
                  >
                    <Text style={[style.filterChipText, statusFilter === item.id && style.filterChipTextActive]}>
                      {item.label}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Nombre de chambres */}
              <Text style={style.filterLabel}>Chambres minimum</Text>
              <View style={style.filterRow}>
                {[0, 1, 2, 3, 4, 5].map((num) => (
                  <Pressable
                    key={num}
                    style={[style.filterChip, bedsFilter === num && style.filterChipActive]}
                    onPress={() => setBedsFilter(num)}
                  >
                    <Text style={[style.filterChipText, bedsFilter === num && style.filterChipTextActive]}>
                      {num === 0 ? 'Tous' : `${num}+`}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Budget */}
              <Text style={style.filterLabel}>Budget maximum (FCFA)</Text>
              <View style={style.priceButtons}>
                {[
                  { label: '200K', value: 200000 },
                  { label: '500K', value: 500000 },
                  { label: '1M', value: 1000000 },
                  { label: '5M', value: 5000000 },
                  { label: '20M', value: 20000000 },
                  { label: '50M+', value: 150000000 },
                ].map((item) => (
                  <Pressable
                    key={item.value}
                    style={[style.priceChip, priceRange.max === item.value && style.priceChipActive]}
                    onPress={() => setPriceRange({ min: 0, max: item.value })}
                  >
                    <Text style={[style.priceChipText, priceRange.max === item.value && style.priceChipTextActive]}>
                      {item.label}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Boutons */}
              <View style={style.filterActions}>
                <Pressable style={style.resetFilterButton} onPress={resetFilters}>
                  <Text style={style.resetFilterText}>Réinitialiser</Text>
                </Pressable>
                <Pressable style={style.applyButton} onPress={() => setShowFilterModal(false)}>
                  <Text style={style.applyButtonText}>Appliquer</Text>
                </Pressable>
              </View>
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Profile Modal */}
      <Modal visible={showProfileModal} transparent animationType="slide" onRequestClose={() => setShowProfileModal(false)}>
        <Pressable style={style.modalOverlay} onPress={() => setShowProfileModal(false)}>
          <Pressable style={style.profileModalContent} onPress={() => {}}>
            <Pressable style={style.modalCloseButton} onPress={() => setShowProfileModal(false)}>
              <MaterialIcons name="close" size={24} color={COLORS.dark} />
            </Pressable>

            <View style={style.profileModalHeader}>
              {currentUser?.avatar_url ? (
                <Image source={{ uri: currentUser.avatar_url }} style={style.modalProfileImage} />
              ) : (
                <View style={[style.modalAvatarPlaceholder, style.modalProfileImage]}>
                  <Text style={style.modalAvatarText}>{userInitials}</Text>
                </View>
              )}
              <Text style={style.modalName}>{userName}</Text>
              <Text style={style.modalEmail}>{userEmail}</Text>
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
                  router.replace('/(auth)/login');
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
  header: { 
    paddingHorizontal: 20, 
    paddingTop: 10, 
    paddingBottom: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  headerLeft: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  headerLogo: { 
    width: 45, 
    height: 45, 
    borderRadius: 22.5,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  
  greeting: { fontSize: 12, color: COLORS.grey },
  appTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.dark },


  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.light, justifyContent: 'center', alignItems: 'center' },
  profilePressable: { width: 45, height: 45, borderRadius: 22.5, overflow: 'visible', position: 'relative' },
  profileImage: { width: '100%', height: '100%', borderRadius: 22.5 },
  avatarPlaceholder: { width: '100%', height: '100%', borderRadius: 22.5, backgroundColor: '#2563EB', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  onlineIndicator: { position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: '#4CAF50', borderWidth: 2, borderColor: COLORS.white },

  searchContainer: { paddingHorizontal: 20, marginBottom: 10 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.light, borderRadius: 15, paddingHorizontal: 15, height: 55, gap: 10 },
  searchInput: { flex: 1, fontSize: 15, color: COLORS.dark },
  filterButton: { padding: 5, position: 'relative' },
  filterBadge: { position: 'absolute', top: -2, right: -2, backgroundColor: COLORS.red || '#E91E63', borderRadius: 8, minWidth: 16, height: 16, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 3 },
  filterBadgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  categoriesContainer: { paddingHorizontal: 20, marginBottom: 10, gap: 8, flexDirection: 'row' },
  categoryButton: { flexDirection: 'row', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 25, backgroundColor: COLORS.light, marginRight: 8, alignItems: 'center', gap: 6 },
  categoryButtonActive: { backgroundColor: COLORS.dark },
  categoryText: { fontSize: 13, fontWeight: '600', color: COLORS.grey },
  categoryTextActive: { color: COLORS.white },

  cityFilterContainer: { marginBottom: 10 },
  cityFilter: { paddingHorizontal: 20, gap: 8, flexDirection: 'row' },
  cityChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.light, marginRight: 8 },
  cityChipActive: { backgroundColor: COLORS.blue },
  cityChipText: { fontSize: 12, color: COLORS.grey, fontWeight: '600' },
  cityChipTextActive: { color: COLORS.white },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 10, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
  resetText: { fontSize: 13, color: COLORS.blue, fontWeight: '600' },

  emptyState: { alignItems: 'center', paddingVertical: 60, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark, marginTop: 15 },
  emptySubtitle: { fontSize: 14, color: COLORS.grey, textAlign: 'center', marginTop: 8, lineHeight: 20 },
  resetButton: { marginTop: 20, paddingHorizontal: 25, paddingVertical: 12, backgroundColor: COLORS.dark, borderRadius: 25 },
  resetButtonText: { color: COLORS.white, fontSize: 14, fontWeight: '600' },

  listContent: { paddingHorizontal: 20, paddingBottom: 20, gap: 15 },
  card: { backgroundColor: COLORS.white, borderRadius: 20, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  cardImageContainer: { position: 'relative' },
  cardImage: { width: '100%', height: 200 },
  tag: { position: 'absolute', top: 15, left: 15, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  tagText: { color: COLORS.white, fontSize: 11, fontWeight: '600' },
  typeBadge: { position: 'absolute', bottom: 15, left: 15, flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.blue, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, gap: 4 },
  typeBadgeText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  heartButton: { position: 'absolute', top: 15, right: 15, width: 35, height: 35, borderRadius: 17.5, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  cardContent: { padding: 15 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark, flex: 1 },
  cardPrice: { fontSize: 14, fontWeight: 'bold', color: COLORS.blue },
  priceSuffix: { fontSize: 10, color: COLORS.grey },
  cardLocation: { fontSize: 12, color: COLORS.grey, marginBottom: 10 },
  facilities: { flexDirection: 'row', gap: 15 },
  facility: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  facilityText: { fontSize: 12, color: COLORS.grey },

  // Modal overlay
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  
  // Filter Modal
  filterModalContent: { backgroundColor: COLORS.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  filterLabel: { fontSize: 15, fontWeight: '600', color: COLORS.dark, marginBottom: 10, marginTop: 15 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: COLORS.light },
  filterChipActive: { backgroundColor: COLORS.dark },
  filterChipText: { fontSize: 13, color: COLORS.grey, fontWeight: '600' },
  filterChipTextActive: { color: COLORS.white },
  priceButtons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  priceChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: COLORS.light },
  priceChipActive: { backgroundColor: COLORS.blue },
  priceChipText: { fontSize: 13, color: COLORS.grey, fontWeight: '600' },
  priceChipTextActive: { color: COLORS.white },
  filterActions: { flexDirection: 'row', gap: 12, marginTop: 25, paddingTop: 20, borderTopWidth: 1, borderTopColor: COLORS.light },
  resetFilterButton: { flex: 1, paddingVertical: 15, borderRadius: 15, backgroundColor: COLORS.light, alignItems: 'center' },
  resetFilterText: { fontSize: 15, fontWeight: '600', color: COLORS.dark },
  applyButton: { flex: 2, paddingVertical: 15, borderRadius: 15, backgroundColor: COLORS.dark, alignItems: 'center' },
  applyButtonText: { fontSize: 15, fontWeight: '600', color: COLORS.white },

  // Profile Modal
  profileModalContent: { backgroundColor: COLORS.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20, paddingBottom: 40 },
  modalCloseButton: { position: 'absolute', top: 20, right: 20, width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.light, justifyContent: 'center', alignItems: 'center' },
  profileModalHeader: { alignItems: 'center', marginTop: 20, marginBottom: 30 },
  modalProfileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  modalAvatarPlaceholder: { backgroundColor: '#2563EB', justifyContent: 'center', alignItems: 'center' },
  modalAvatarText: { color: '#FFFFFF', fontSize: 36, fontWeight: 'bold' },
  modalName: { fontSize: 24, fontWeight: 'bold', color: COLORS.dark, marginBottom: 5 },
  modalEmail: { fontSize: 16, color: COLORS.grey },
  modalMenu: { gap: 5 },
  modalMenuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 10, borderRadius: 10, gap: 15 },
  modalMenuText: { flex: 1, fontSize: 16, color: COLORS.dark },
});

export default HomeScreen;