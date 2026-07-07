import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import { AuthService } from '@/src/services/auth.service';

export default function ProfileScreen() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // États pour l'édition
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editAvatar, setEditAvatar] = useState('');
  const [editCover, setEditCover] = useState('');

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const user = await AuthService.getCurrentUser();
    setCurrentUser(user);
    if (user) {
      setEditName(user.full_name || '');
      setEditPhone(user.phone || '');
      setEditAvatar(user.avatar_url || '');
      setEditCover(user.cover_url || '');
    }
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
    setShowEditModal(true);
  };

  const handleSaveProfile = async () => {
    if (!editName.trim()) {
      Alert.alert('Erreur', 'Le nom ne peut pas être vide');
      return;
    }

    setIsLoading(true);

    try {
      const updates = {
        full_name: editName,
        phone: editPhone,
        avatar_url: editAvatar,
        cover_url: editCover,
      };

      const success = await AuthService.updateProfile(currentUser.id, updates);

      if (success) {
        await loadUser(); // Recharger l'utilisateur
        setShowEditModal(false);
        Alert.alert('Succès', 'Profil mis à jour avec succès !');
      } else {
        Alert.alert('Erreur', 'Impossible de mettre à jour le profil');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Une erreur est survenue');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Déconnexion', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Déconnexion',
        style: 'destructive',
        onPress: async () => {
          await AuthService.logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const userName = currentUser?.full_name || 'Utilisateur';
  const userEmail = currentUser?.email || '';
  const userRole = currentUser?.role === 'owner' ? 'Propriétaire' : 'Locataire';
  const userInitials = getInitials(userName);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ✅ COVER PHOTO */}
        <View style={styles.coverContainer}>
          {currentUser?.cover_url ? (
            <Image source={{ uri: currentUser.cover_url }} style={styles.coverImage} />
          ) : (
            <View style={styles.coverPlaceholder}>
              <MaterialIcons name="landscape" size={60} color="#FFF" />
            </View>
          )}

          {/* Bouton modifier cover */}
          <Pressable style={styles.editCoverButton} onPress={handleEditProfile}>
            <MaterialIcons name="camera-alt" size={20} color="#FFF" />
          </Pressable>

          {/* ✅ AVATAR */}
          <View style={styles.avatarContainer}>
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
            <Pressable style={styles.editAvatarButton} onPress={handleEditProfile}>
              <MaterialIcons name="edit" size={14} color="#FFF" />
            </Pressable>
          </View>
        </View>

        {/* ✅ INFOS UTILISATEUR */}
        <View style={styles.infoSection}>
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
          <View style={styles.roleBadge}>
            <MaterialIcons
              name={currentUser?.role === 'owner' ? 'business' : 'person'}
              size={16}
              color={COLORS.blue}
            />
            <Text style={styles.roleText}>{userRole}</Text>
          </View>

          <Pressable style={styles.editButton} onPress={handleEditProfile}>
            <MaterialIcons name="edit" size={20} color="#FFF" />
            <Text style={styles.editButtonText}>Modifier le profil</Text>
          </Pressable>
        </View>

        {/* ✅ STATS */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <MaterialIcons name="favorite" size={24} color="#E91E63" />
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Favoris</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="visibility" size={24} color={COLORS.blue} />
            <Text style={styles.statValue}>45</Text>
            <Text style={styles.statLabel}>Vus</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="event" size={24} color="#4CAF50" />
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Visites</Text>
          </View>
        </View>

        {/* ✅ MENU */}
        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Paramètres</Text>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="person" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>Informations personnelles</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="notifications" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>Notifications</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="security" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>Sécurité et confidentialité</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="help" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>Aide et support</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={[styles.menuItem, styles.logoutItem]} onPress={handleLogout}>
            <View style={[styles.menuIconContainer, styles.logoutIconContainer]}>
              <MaterialIcons name="logout" size={24} color={COLORS.red} />
            </View>
            <Text style={[styles.menuText, styles.logoutText]}>Déconnexion</Text>
          </Pressable>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ✅ MODAL D'ÉDITION */}
      <Modal visible={showEditModal} transparent animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => setShowEditModal(false)}>
          <Pressable style={styles.modalContent} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Modifier le profil</Text>
              <Pressable onPress={() => setShowEditModal(false)}>
                <MaterialIcons name="close" size={24} color={COLORS.dark} />
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Cover URL */}
              <Text style={styles.inputLabel}>URL de la photo de couverture</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="landscape" size={22} color={COLORS.grey} />
                <TextInput
                  style={styles.input}
                  placeholder="https://example.com/cover.jpg"
                  placeholderTextColor={COLORS.grey}
                  value={editCover}
                  onChangeText={setEditCover}
                />
              </View>

              {/* Avatar URL */}
              <Text style={styles.inputLabel}>URL de la photo de profil</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="person" size={22} color={COLORS.grey} />
                <TextInput
                  style={styles.input}
                  placeholder="https://example.com/avatar.jpg"
                  placeholderTextColor={COLORS.grey}
                  value={editAvatar}
                  onChangeText={setEditAvatar}
                />
              </View>

              {/* Nom */}
              <Text style={styles.inputLabel}>Nom complet</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="badge" size={22} color={COLORS.grey} />
                <TextInput
                  style={styles.input}
                  placeholder="Votre nom"
                  placeholderTextColor={COLORS.grey}
                  value={editName}
                  onChangeText={setEditName}
                />
              </View>

              {/* Téléphone */}
              <Text style={styles.inputLabel}>Téléphone</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="phone" size={22} color={COLORS.grey} />
                <TextInput
                  style={styles.input}
                  placeholder="+237 6XX XXX XXX"
                  placeholderTextColor={COLORS.grey}
                  keyboardType="phone-pad"
                  value={editPhone}
                  onChangeText={setEditPhone}
                />
              </View>

              {/* Aperçu */}
              <Text style={styles.inputLabel}>Aperçu</Text>
              <View style={styles.previewContainer}>
                {editCover ? (
                  <Image source={{ uri: editCover }} style={styles.previewCover} />
                ) : (
                  <View style={[styles.previewCover, styles.previewCoverPlaceholder]} />
                )}
                <View style={styles.previewAvatarContainer}>
                  {editAvatar ? (
                    <Image source={{ uri: editAvatar }} style={styles.previewAvatar} />
                  ) : (
                    <View style={styles.previewAvatarPlaceholder}>
                      <Text style={styles.previewAvatarText}>
                        {getInitials(editName)}
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Bouton sauvegarder */}
              <Pressable
                style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
                onPress={handleSaveProfile}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFF" size="small" />
                ) : (
                  <Text style={styles.saveButtonText}>Enregistrer</Text>
                )}
              </Pressable>
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  // ✅ COVER
  coverContainer: {
    position: 'relative',
    height: 200,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editCoverButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // ✅ AVATAR
  avatarContainer: {
    position: 'absolute',
    bottom: -50,
    left: '50%',
    marginLeft: -50,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: COLORS.white,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: COLORS.white,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  // ✅ INFOS
  infoSection: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  userEmail: {
    fontSize: 14,
    color: COLORS.grey,
    marginTop: 5,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginTop: 10,
    gap: 5,
  },
  roleText: {
    fontSize: 13,
    color: COLORS.blue,
    fontWeight: '600',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blue,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 15,
    gap: 8,
  },
  editButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  // ✅ STATS
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginTop: 10,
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
  // ✅ MENU
  menuSection: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 15,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 15,
    marginBottom: 10,
  },
  menuIconContainer: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
    fontWeight: '500',
  },
  logoutItem: {
    marginTop: 20,
  },
  logoutIconContainer: {
    backgroundColor: '#FFEBEE',
  },
  logoutText: {
    color: COLORS.red,
  },
  // ✅ MODAL
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 8,
    marginTop: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.light,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
  },
  previewContainer: {
    marginTop: 20,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: COLORS.light,
  },
  previewCover: {
    width: '100%',
    height: 120,
  },
  previewCoverPlaceholder: {
    backgroundColor: '#2563EB',
  },
  previewAvatarContainer: {
    position: 'absolute',
    bottom: -30,
    left: '50%',
    marginLeft: -30,
  },
  previewAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  previewAvatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  previewAvatarText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: COLORS.blue,
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  saveButtonDisabled: {
    backgroundColor: '#999',
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});