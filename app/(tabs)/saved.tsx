import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import { AuthService } from '@/src/services/auth.service';
import houses from '@/src/consts/houses';

export default function SavedScreen() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [favorites, setFavorites] = useState<any[]>(houses.slice(0, 3)); // Mock favoris

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const user = await AuthService.getCurrentUser();
    setCurrentUser(user);
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    const names = name.trim().split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return name.trim().substring(0, 2).toUpperCase();
  };

  const handleEditProfile = () => {
    Alert.alert('Modifier le profil', 'Fonctionnalité à venir !');
  };

  const handleNotifications = () => {
    if (notificationsEnabled) {
      setNotificationsEnabled(false);
      Alert.alert('Notifications', 'Notifications désactivées');
    } else {
      Alert.alert(
        'Activer les notifications',
        'Voulez-vous recevoir des notifications pour les nouveaux biens ?',
        [
          { text: 'Annuler', style: 'cancel' },
          {
            text: 'Activer',
            onPress: () => {
              setNotificationsEnabled(true);
              Alert.alert('Succès', 'Notifications activées !');
            },
          },
        ]
      );
    }
  };

  const handleRemoveFavorite = (houseId: string) => {
    Alert.alert(
      'Retirer des favoris',
      'Voulez-vous retirer ce bien de vos favoris ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Retirer',
          style: 'destructive',
          onPress: () => {
            setFavorites(favorites.filter((h) => h.id !== houseId));
          },
        },
      ]
    );
  };

  const userName = currentUser?.full_name || 'Utilisateur';
  const userInitials = getInitials(userName);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* ✅ HEADER PERSONNALISÉ */}
      <View style={styles.header}>
        {/* Avatar avec initiales */}
        <Pressable style={styles.avatarContainer} onPress={handleEditProfile}>
          {currentUser?.avatar_url ? (
            <Image
              source={{ uri: currentUser.avatar_url }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>{userInitials}</Text>
            </View>
          )}
          {/* Badge de modification */}
          <View style={styles.editBadge}>
            <MaterialIcons name="edit" size={10} color="#FFF" />
          </View>
        </Pressable>

        {/* Titre avec cœur */}
        <View style={styles.headerTitle}>
          <MaterialIcons name="favorite" size={22} color="#E91E63" />
          <Text style={styles.headerTitleText}>Mes Favoris</Text>
        </View>

        {/* Bouton paramètres */}
        <Pressable style={styles.settingsButton} onPress={handleEditProfile}>
          <MaterialIcons name="settings" size={24} color={COLORS.dark} />
        </Pressable>
      </View>

      {/* ✅ CONTENU */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats rapides */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <MaterialIcons name="favorite" size={24} color="#E91E63" />
            <Text style={styles.statValue}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favoris</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="visibility" size={24} color={COLORS.blue} />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Vus</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="event" size={24} color="#4CAF50" />
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Visites</Text>
          </View>
        </View>

        {/* Titre section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Biens sauvegardés</Text>
          <Pressable>
            <Text style={styles.viewAll}>Tout voir</Text>
          </Pressable>
        </View>

        {/* Liste des favoris */}
        {favorites.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialIcons name="favorite-border" size={80} color={COLORS.light} />
            <Text style={styles.emptyTitle}>Aucun favori</Text>
            <Text style={styles.emptySubtitle}>
              Commencez à sauvegarder les biens qui vous intéressent
            </Text>
            <Pressable
              style={styles.exploreButton}
              onPress={() => router.push('/(tabs)/explore')}
            >
              <Text style={styles.exploreButtonText}>Explorer les biens</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.favoritesList}>
            {favorites.map((house) => (
              <Pressable
                key={house.id}
                style={styles.favoriteCard}
                onPress={() =>
                  router.push({
                    pathname: '/details',
                    params: { id: house.id },
                  })
                }
              >
                <Image source={house.image} style={styles.favoriteImage} />
                <View style={styles.favoriteContent}>
                  <View style={styles.favoriteHeader}>
                    <Text style={styles.favoriteTitle} numberOfLines={1}>
                      {house.title}
                    </Text>
                    <Pressable
                      onPress={() => handleRemoveFavorite(house.id)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <MaterialIcons name="favorite" size={22} color="#E91E63" />
                    </Pressable>
                  </View>
                  <Text style={styles.favoriteLocation} numberOfLines={1}>
                    {house.location}
                  </Text>
                  <View style={styles.favoriteFooter}>
                    <Text style={styles.favoritePrice}>
                      {house.price?.toLocaleString('fr-FR') || '0'} FCFA
                    </Text>
                    <View style={styles.favoriteTag}>
                      <Text style={styles.favoriteTagText}>
                        {house.status === 'rent' ? 'À Louer' : 'À Vendre'}
                      </Text>
                    </View>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* ✅ BOUTON NOTIFICATIONS */}
        <View style={styles.notificationsSection}>
          <Text style={styles.notificationsTitle}>Notifications</Text>
          <Pressable
            style={[
              styles.notificationsButton,
              notificationsEnabled && styles.notificationsButtonActive,
            ]}
            onPress={handleNotifications}
          >
            <MaterialIcons
              name={notificationsEnabled ? 'notifications-active' : 'notifications-none'}
              size={24}
              color={notificationsEnabled ? '#FFF' : COLORS.dark}
            />
            <Text
              style={[
                styles.notificationsButtonText,
                notificationsEnabled && styles.notificationsButtonTextActive,
              ]}
            >
              {notificationsEnabled ? 'Notifications activées' : 'Activer les notifications'}
            </Text>
            {notificationsEnabled && (
              <MaterialIcons name="check-circle" size={20} color="#FFF" />
            )}
          </Pressable>
          <Text style={styles.notificationsHint}>
            Recevez des alertes pour les nouveaux biens correspondant à vos critères
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  // ✅ HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // ✅ STATS
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.light,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 5,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.grey,
    marginTop: 2,
  },
  // ✅ SECTION HEADER
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  viewAll: {
    fontSize: 14,
    color: COLORS.blue,
    fontWeight: '600',
  },
  // ✅ EMPTY STATE
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 20,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.grey,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  exploreButton: {
    marginTop: 25,
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: COLORS.dark,
    borderRadius: 25,
  },
  exploreButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  // ✅ FAVORITES LIST
  favoritesList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  favoriteCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  favoriteImage: {
    width: 120,
    height: 120,
  },
  favoriteContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  favoriteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  favoriteTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.dark,
    flex: 1,
    marginRight: 8,
  },
  favoriteLocation: {
    fontSize: 12,
    color: COLORS.grey,
    marginTop: 4,
  },
  favoriteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  favoritePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.blue,
  },
  favoriteTag: {
    backgroundColor: COLORS.light,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  favoriteTagText: {
    fontSize: 10,
    color: COLORS.dark,
    fontWeight: '600',
  },
  // ✅ NOTIFICATIONS
  notificationsSection: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  notificationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 12,
  },
  notificationsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.light,
    borderRadius: 15,
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 10,
  },
  notificationsButtonActive: {
    backgroundColor: '#4CAF50',
  },
  notificationsButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
  },
  notificationsButtonTextActive: {
    color: '#FFF',
  },
  notificationsHint: {
    fontSize: 12,
    color: COLORS.grey,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 16,
  },
});