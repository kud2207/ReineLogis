import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  Pressable,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header avec bouton retour */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color={COLORS.dark} />
        </Pressable>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={{ width: 40 }} /> {/* Espace pour centrer le titre */}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Infos Utilisateur */}
        <View style={styles.profileHeader}>
          <Image
            source={require('@/src/assets/person.jpg')}
            style={styles.profileImage}
          />
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
          <Pressable style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* Menu Options */}
        <View style={styles.menuContainer}>
          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="favorite" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>My Favorites</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="home" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>My Properties</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="settings" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>Settings</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <MaterialIcons name="help" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.menuText}>Help & Support</Text>
            <MaterialIcons name="chevron-right" size={24} color={COLORS.grey} />
          </Pressable>

          <Pressable style={[styles.menuItem, { marginTop: 20 }]}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#FFE5E5' }]}>
              <MaterialIcons name="logout" size={24} color={COLORS.red} />
            </View>
            <Text style={[styles.menuText, { color: COLORS.red }]}>Logout</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  backButton: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: COLORS.light, justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.dark },
  profileHeader: { alignItems: 'center', paddingVertical: 30 },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  name: { fontSize: 24, fontWeight: 'bold', color: COLORS.dark },
  email: { fontSize: 16, color: COLORS.grey, marginTop: 5, marginBottom: 20 },
  editButton: {
    paddingHorizontal: 25, paddingVertical: 10,
    backgroundColor: COLORS.light, borderRadius: 20,
  },
  editButtonText: { fontSize: 14, fontWeight: '600', color: COLORS.dark },
  menuContainer: { paddingHorizontal: 20, paddingBottom: 40 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.white, paddingVertical: 15, paddingHorizontal: 10,
    borderRadius: 15, marginBottom: 10,
  },
  menuIconContainer: {
    width: 45, height: 45, borderRadius: 12,
    backgroundColor: '#E8F0FE', justifyContent: 'center', alignItems: 'center',
    marginRight: 15,
  },
  menuText: { flex: 1, fontSize: 16, color: COLORS.dark, fontWeight: '500' },
});