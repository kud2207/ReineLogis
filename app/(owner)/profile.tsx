import React from 'react';
import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';

export default function OwnerProfileScreen() {
  const router = useRouter();

  const menuItems = [
    { icon: 'person', label: 'Informations personnelles', color: COLORS.blue },
    { icon: 'business', label: 'Informations agence', color: COLORS.blue },
    { icon: 'payment', label: 'Méthodes de paiement', color: COLORS.blue },
    { icon: 'notifications', label: 'Notifications', color: COLORS.blue },
    { icon: 'help', label: 'Aide & Support', color: COLORS.blue },
    { icon: 'logout', label: 'Déconnexion', color: COLORS.red },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Profil Propriétaire</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Image
            source={require('@/src/assets/person.jpg')}
            style={styles.profileImage}
          />
          <Text style={styles.name}>Jean Kamga</Text>
          <Text style={styles.email}>jean.kamga@example.com</Text>
          <View style={styles.badge}>
            <MaterialIcons name="verified" size={16} color="#4CAF50" />
            <Text style={styles.badgeText}>Propriétaire vérifié</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>Biens</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>4.8</Text>
            <Text style={styles.statLabel}>Note</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Locations</Text>
          </View>
        </View>

        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <Pressable
              key={index}
              style={styles.menuItem}
              onPress={() => item.label === 'Déconnexion' && router.replace('/login')}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                <MaterialIcons name={item.icon as any} size={22} color={item.color} />
              </View>
              <Text style={[styles.menuText, item.label === 'Déconnexion' && { color: COLORS.red }]}>
                {item.label}
              </Text>
              <MaterialIcons name="chevron-right" size={22} color={COLORS.grey} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingHorizontal: 20, paddingVertical: 15 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  profileHeader: { alignItems: 'center', paddingVertical: 20 },
  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  name: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  email: { fontSize: 14, color: COLORS.grey, marginTop: 5 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginTop: 10,
    gap: 5,
  },
  badgeText: { fontSize: 12, color: '#4CAF50', fontWeight: '600' },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    marginHorizontal: 20,
    backgroundColor: COLORS.light,
    borderRadius: 15,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  statLabel: { fontSize: 12, color: COLORS.grey, marginTop: 4 },
  statDivider: { width: 1, height: 40, backgroundColor: COLORS.grey + '40' },
  menuContainer: { paddingHorizontal: 20, paddingBottom: 40 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuText: { flex: 1, fontSize: 15, color: COLORS.dark, fontWeight: '500' },
});