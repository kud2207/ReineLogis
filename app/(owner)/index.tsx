import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import { formatPrice } from '@/src/utils/format';

export default function OwnerDashboard() {
  const router = useRouter();

  const stats = [
    { label: 'Biens actifs', value: '5', icon: 'home', color: COLORS.blue },
    { label: 'Visites ce mois', value: '12', icon: 'event', color: '#4CAF50' },
    { label: 'Revenus', value: formatPrice(1300000), icon: 'attach-money', color: '#FF9800' },
    { label: 'Candidatures', value: '8', icon: 'people', color: '#9C27B0' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bonjour,</Text>
          <Text style={styles.name}>Jean Kamga 👋</Text>
        </View>
        <Pressable
          style={styles.addButton}
          onPress={() => router.push('/(owner)/add-property')}
        >
          <MaterialIcons name="add" size={24} color={COLORS.white} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <MaterialIcons name={stat.icon as any} size={24} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Actions rapides */}
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <View style={styles.quickActions}>
          <Pressable
            style={styles.actionButton}
            onPress={() => router.push('/(owner)/add-property')}
          >
            <MaterialIcons name="add-home" size={28} color={COLORS.blue} />
            <Text style={styles.actionText}>Ajouter un bien</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => router.push('/(owner)/applications')}
          >
            <MaterialIcons name="assignment" size={28} color={COLORS.blue} />
            <Text style={styles.actionText}>Voir candidatures</Text>
          </Pressable>
        </View>

        {/* Dernières activités */}
        <Text style={styles.sectionTitle}>Activité récente</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <MaterialIcons name="event" size={20} color={COLORS.blue} />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Nouvelle visite planifiée</Text>
              <Text style={styles.activitySubtitle}>Villa Bonapriso - Demain à 14h</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <MaterialIcons name="payment" size={20} color="#4CAF50" />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Paiement reçu</Text>
              <Text style={styles.activitySubtitle}>{formatPrice(850000)} - Loyer Mars</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <MaterialIcons name="person-add" size={20} color="#FF9800" />
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Nouvelle candidature</Text>
              <Text style={styles.activitySubtitle}>Appartement Bastos</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  greeting: { fontSize: 14, color: COLORS.grey },
  name: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  addButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.dark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 25,
  },
  statCard: {
    width: '47%',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.dark },
  statLabel: { fontSize: 12, color: COLORS.grey, marginTop: 4 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 25,
  },
  actionButton: {
    flex: 1,
    backgroundColor: COLORS.light,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    gap: 8,
  },
  actionText: { fontSize: 13, fontWeight: '600', color: COLORS.dark, textAlign: 'center' },
  activityCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  activityContent: { flex: 1, marginLeft: 12 },
  activityTitle: { fontSize: 14, fontWeight: '600', color: COLORS.dark },
  activitySubtitle: { fontSize: 12, color: COLORS.grey, marginTop: 2 },
});