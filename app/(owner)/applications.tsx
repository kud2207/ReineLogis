import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import COLORS from '@/src/consts/color';

const { width } = Dimensions.get('window');

// ✅ Données mockées enrichies avec différents types de demandes
const mockApplications = [
  {
    id: '1',
    userName: 'Paul Atangana',
    userEmail: 'paul.atangana@email.com',
    userPhone: '+237 6XX XXX XXX',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Villa Bonapriso',
    propertyImage: require('@/src/assets/house1.jpg'),
    date: '2024-03-15',
    time: '14:00',
    status: 'pending',
    type: 'visit',
    message: 'Je souhaite visiter la villa ce samedi à 14h.',
    documents: 3,
  },
  {
    id: '2',
    userName: 'Sophie Mbarga',
    userEmail: 'sophie.mbarga@email.com',
    userPhone: '+237 6XX XXX XXX',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Appartement Bastos',
    propertyImage: require('@/src/assets/house2.jpg'),
    date: '2024-03-14',
    time: '10:00',
    status: 'approved',
    type: 'rent_confirm',
    message: 'Je confirme le paiement du loyer de Mars.',
    documents: 4,
  },
  {
    id: '3',
    userName: 'Jean Dupont',
    userEmail: 'jean.dupont@email.com',
    userPhone: '+237 6XX XXX XXX',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Studio Akwa',
    propertyImage: require('@/src/assets/house3.jpg'),
    date: '2024-03-13',
    time: '16:00',
    status: 'pending',
    type: 'payment',
    message: 'Je souhaite payer le loyer via MTN MoMo.',
    documents: 2,
  },
  {
    id: '4',
    userName: 'Marie Nkomo',
    userEmail: 'marie.nkomo@email.com',
    userPhone: '+237 6XX XXX XXX',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Duplex Deïdo',
    propertyImage: require('@/src/assets/house4.jpg'),
    date: '2024-03-12',
    time: '11:00',
    status: 'approved',
    type: 'visit',
    message: 'Visite confirmée pour demain à 11h.',
    documents: 5,
  },
  {
    id: '5',
    userName: 'Pierre Essomba',
    userEmail: 'pierre.essomba@email.com',
    userPhone: '+237 6XX XXX XXX',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Villa Limbé',
    propertyImage: require('@/src/assets/house1.jpg'),
    date: '2024-03-10',
    time: '09:00',
    status: 'rejected',
    type: 'visit',
    message: 'Demande de visite refusée - bien déjà loué.',
    documents: 1,
  },
  {
    id: '6',
    userName: 'Claire Biya',
    userEmail: 'claire.biya@email.com',
    userPhone: '+237 6XX XXX XXX',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Appartement Hippodrome',
    propertyImage: require('@/src/assets/house2.jpg'),
    date: '2024-03-08',
    time: '15:00',
    status: 'approved',
    type: 'rent_confirm',
    message: 'Loyer de Février confirmé et payé.',
    documents: 3,
  },
];

// ✅ Types de demandes
const requestTypes = [
  { id: 'all', label: 'Toutes', icon: 'apps', color: COLORS.dark },
  { id: 'visit', label: 'Visites', icon: 'event', color: '#2563EB' },
  { id: 'rent_confirm', label: 'Loyers', icon: 'receipt-long', color: '#4CAF50' },
  { id: 'payment', label: 'Paiements', icon: 'payment', color: '#FF9800' },
];

// ✅ Statuts
const statusConfig = {
  pending: { label: 'En attente', color: '#FF9800', bg: '#FFF3E0', icon: 'pending' },
  approved: { label: 'Approuvée', color: '#4CAF50', bg: '#E8F5E9', icon: 'check-circle' },
  rejected: { label: 'Refusée', color: '#F44336', bg: '#FFEBEE', icon: 'cancel' },
};

// ✅ Types de demandes (pour affichage)
const typeConfig = {
  visit: { label: 'Demande de visite', icon: 'event', color: '#2563EB' },
  rent_confirm: { label: 'Confirmation loyer', icon: 'receipt-long', color: '#4CAF50' },
  payment: { label: 'Demande de paiement', icon: 'payment', color: '#FF9800' },
};

export default function ApplicationsScreen() {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [activeChart, setActiveChart] = useState(0);

  // ✅ Filtrer par type
  const filteredApplications = selectedType === 'all'
    ? mockApplications
    : mockApplications.filter(app => app.type === selectedType);

  // ✅ Stats
  const pendingCount = mockApplications.filter(a => a.status === 'pending').length;
  const approvedCount = mockApplications.filter(a => a.status === 'approved').length;
  const rejectedCount = mockApplications.filter(a => a.status === 'rejected').length;
  const visitCount = mockApplications.filter(a => a.type === 'visit').length;
  const rentCount = mockApplications.filter(a => a.type === 'rent_confirm').length;
  const paymentCount = mockApplications.filter(a => a.type === 'payment').length;

  // ✅ Données pour graphique d'évolution
  const evolutionData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        data: [3, 5, 4, 7, 6, 8, 4], // Visites
        color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
        strokeWidth: 2,
      },
      {
        data: [2, 3, 2, 4, 3, 5, 2], // Loyers
        color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
        strokeWidth: 2,
      },
      {
        data: [1, 2, 1, 3, 2, 4, 1], // Paiements
        color: (opacity = 1) => `rgba(255, 152, 0, ${opacity})`,
        strokeWidth: 2,
      },
    ],
    legend: ['Visites', 'Loyers', 'Paiements'],
  };

  const chartConfig = {
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    propsForDots: { r: '5', strokeWidth: '2', stroke: '#2563EB' },
  };

  const periods = [
    { id: 'week', label: 'Cette semaine' },
    { id: 'month', label: 'Ce mois' },
    { id: '3months', label: '3 mois' },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const handleAction = (action: string, app: any) => {
    Alert.alert(
      action === 'approve' ? 'Approuver' : action === 'reject' ? 'Refuser' : 'Contacter',
      `Voulez-vous ${action === 'approve' ? 'approuver' : action === 'reject' ? 'refuser' : 'contacter'} ${app.userName} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Confirmer', 
          onPress: () => {
            // Ici on mettrait à jour le statut dans la base de données
            Alert.alert('Succès', `Action effectuée pour ${app.userName}`);
          }
        },
      ]
    );
  };

  const renderApplication = (item: any) => {
    const status = statusConfig[item.status as keyof typeof statusConfig];
    const type = typeConfig[item.type as keyof typeof typeConfig];

    return (
      <Pressable key={item.id} style={styles.card}>
        {/* Image du bien */}
        <Image source={item.propertyImage} style={styles.propertyImage} />
        
        {/* Badge type */}
        <View style={[styles.typeBadge, { backgroundColor: type.color + '20' }]}>
          <MaterialIcons name={type.icon} size={14} color={type.color} />
          <Text style={[styles.typeBadgeText, { color: type.color }]}>
            {type.label}
          </Text>
        </View>

        <View style={styles.content}>
          {/* Header avec avatar et nom */}
          <View style={styles.cardHeader}>
            <View style={styles.userRow}>
              <Image source={item.userImage} style={styles.avatar} />
              <View>
                <Text style={styles.userName}>{item.userName}</Text>
                <Text style={styles.propertyTitle}>{item.propertyTitle}</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <MaterialIcons name={status.icon} size={14} color={status.color} />
              <Text style={[styles.statusText, { color: status.color }]}>
                {status.label}
              </Text>
            </View>
          </View>

          {/* Message */}
          <Text style={styles.message} numberOfLines={2}>
            {item.message}
          </Text>

          {/* Infos */}
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <MaterialIcons name="calendar-today" size={14} color={COLORS.grey} />
              <Text style={styles.infoText}>{formatDate(item.date)}</Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialIcons name="schedule" size={14} color={COLORS.grey} />
              <Text style={styles.infoText}>{item.time}</Text>
            </View>
            <View style={styles.infoItem}>
              <MaterialIcons name="description" size={14} color={COLORS.grey} />
              <Text style={styles.infoText}>{item.documents} docs</Text>
            </View>
          </View>

          {/* Actions */}
          {item.status === 'pending' && (
            <View style={styles.actionsRow}>
              <Pressable
                style={[styles.actionButton, styles.approveButton]}
                onPress={() => handleAction('approve', item)}
              >
                <MaterialIcons name="check" size={18} color="#FFF" />
                <Text style={styles.actionButtonText}>Approuver</Text>
              </Pressable>
              <Pressable
                style={[styles.actionButton, styles.rejectButton]}
                onPress={() => handleAction('reject', item)}
              >
                <MaterialIcons name="close" size={18} color="#FFF" />
                <Text style={styles.actionButtonText}>Refuser</Text>
              </Pressable>
              <Pressable
                style={[styles.actionButton, styles.contactButton]}
                onPress={() => handleAction('contact', item)}
              >
                <MaterialIcons name="chat" size={18} color={COLORS.blue} />
              </Pressable>
            </View>
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ✅ HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.title}>Candidatures</Text>
            <Text style={styles.subtitle}>Gérez les demandes reçues</Text>
          </View>
          <Pressable style={styles.filterButton}>
            <MaterialIcons name="filter-list" size={24} color={COLORS.dark} />
          </Pressable>
        </View>

        {/* ✅ FILTRES PAR TYPE */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.typeFilter}
        >
          {requestTypes.map((type) => (
            <Pressable
              key={type.id}
              style={[
                styles.typeButton,
                selectedType === type.id && styles.typeButtonActive,
              ]}
              onPress={() => setSelectedType(type.id)}
            >
              <MaterialIcons 
                name={type.icon as any} 
                size={18} 
                color={selectedType === type.id ? '#FFF' : type.color} 
              />
              <Text style={[
                styles.typeText,
                selectedType === type.id && styles.typeTextActive,
              ]}>
                {type.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ✅ STATS */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FFF3E0' }]}>
              <MaterialIcons name="pending" size={24} color="#FF9800" />
            </View>
            <Text style={styles.statValue}>{pendingCount}</Text>
            <Text style={styles.statLabel}>En attente</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#E8F5E9' }]}>
              <MaterialIcons name="check-circle" size={24} color="#4CAF50" />
            </View>
            <Text style={styles.statValue}>{approvedCount}</Text>
            <Text style={styles.statLabel}>Approuvées</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FFEBEE' }]}>
              <MaterialIcons name="cancel" size={24} color="#F44336" />
            </View>
            <Text style={styles.statValue}>{rejectedCount}</Text>
            <Text style={styles.statLabel}>Refusées</Text>
          </View>
        </View>

        {/* ✅ STATS PAR TYPE */}
        <View style={styles.typeStatsRow}>
          <View style={styles.typeStatItem}>
            <MaterialIcons name="event" size={20} color="#2563EB" />
            <Text style={styles.typeStatValue}>{visitCount}</Text>
            <Text style={styles.typeStatLabel}>Visites</Text>
          </View>
          <View style={styles.typeStatDivider} />
          <View style={styles.typeStatItem}>
            <MaterialIcons name="receipt-long" size={20} color="#4CAF50" />
            <Text style={styles.typeStatValue}>{rentCount}</Text>
            <Text style={styles.typeStatLabel}>Loyers</Text>
          </View>
          <View style={styles.typeStatDivider} />
          <View style={styles.typeStatItem}>
            <MaterialIcons name="payment" size={20} color="#FF9800" />
            <Text style={styles.typeStatValue}>{paymentCount}</Text>
            <Text style={styles.typeStatLabel}>Paiements</Text>
          </View>
        </View>

        {/* ✅ GRAPHIQUE D'ÉVOLUTION */}
        <View style={styles.chartSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Évolution des demandes</Text>
            <View style={styles.chartIndicators}>
              <View style={[styles.legendDot, { backgroundColor: '#2563EB' }]} />
              <Text style={styles.legendText}>Visites</Text>
              <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.legendText}>Loyers</Text>
              <View style={[styles.legendDot, { backgroundColor: '#FF9800' }]} />
              <Text style={styles.legendText}>Paiements</Text>
            </View>
          </View>

          <View style={styles.chartContainer}>
            <LineChart
              data={evolutionData}
              width={width - 60}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              fromZero
              withDots
              withInnerLines={false}
              withOuterLines={true}
            />
          </View>
        </View>

        {/* ✅ FILTRES TEMPORELS */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.periodFilter}
        >
          {periods.map((period) => (
            <Pressable
              key={period.id}
              style={[
                styles.periodButton,
                selectedPeriod === period.id && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text style={[
                styles.periodText,
                selectedPeriod === period.id && styles.periodTextActive,
              ]}>
                {period.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ✅ LISTE DES CANDIDATURES */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>
            {filteredApplications.length} demande{filteredApplications.length > 1 ? 's' : ''}
          </Text>
        </View>

        <View style={styles.list}>
          {filteredApplications.map((app) => renderApplication(app))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  
  // ✅ HEADER
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerLeft: { flex: 1 },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.dark },
  subtitle: { fontSize: 13, color: COLORS.grey, marginTop: 2 },
  filterButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ✅ TYPE FILTER
  typeFilter: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.light,
    gap: 6,
  },
  typeButtonActive: {
    backgroundColor: COLORS.dark,
  },
  typeText: {
    fontSize: 13,
    color: COLORS.grey,
    fontWeight: '600',
  },
  typeTextActive: {
    color: COLORS.white,
  },

  // ✅ STATS
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 15,
  },
  statCard: {
    flex: 1,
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
  statValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.dark, marginBottom: 4 },
  statLabel: { fontSize: 11, color: COLORS.grey },

  // ✅ TYPE STATS
  typeStatsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    marginHorizontal: 20,
    backgroundColor: COLORS.light,
    borderRadius: 15,
    marginBottom: 20,
  },
  typeStatItem: { flex: 1, alignItems: 'center', gap: 4 },
  typeStatValue: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
  typeStatLabel: { fontSize: 11, color: COLORS.grey },
  typeStatDivider: { width: 1, height: 40, backgroundColor: COLORS.grey + '40' },

  // ✅ CHART
  chartSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 8,
  },
  chartIndicators: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 11,
    color: COLORS.grey,
    marginRight: 10,
  },
  chartContainer: {
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },

  // ✅ PERIOD FILTER
  periodFilter: {
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  periodButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.light,
  },
  periodButtonActive: { backgroundColor: COLORS.dark },
  periodText: { fontSize: 13, color: COLORS.grey, fontWeight: '600' },
  periodTextActive: { color: COLORS.white },

  // ✅ LIST
  listHeader: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  list: { paddingHorizontal: 20, paddingBottom: 20, gap: 15 },
  
  // ✅ CARD
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  propertyImage: {
    width: '100%',
    height: 120,
  },
  typeBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    gap: 4,
  },
  typeBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  content: { padding: 15 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  avatar: { width: 45, height: 45, borderRadius: 22.5 },
  userName: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark },
  propertyTitle: { fontSize: 12, color: COLORS.blue, marginTop: 2 },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 4,
  },
  statusText: { fontSize: 11, fontWeight: '600' },
  message: {
    fontSize: 13,
    color: COLORS.grey,
    marginBottom: 10,
    lineHeight: 18,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: { fontSize: 11, color: COLORS.grey },
  
  // ✅ ACTIONS
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.light,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    gap: 5,
  },
  approveButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
  },
  rejectButton: {
    flex: 1,
    backgroundColor: '#F44336',
  },
  contactButton: {
    backgroundColor: COLORS.light,
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
  },
});