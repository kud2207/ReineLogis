import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LineChart, BarChart, PieChart, ProgressChart } from 'react-native-chart-kit';
import COLORS from '@/src/consts/color';
import { formatPrice } from '@/src/utils/format';
import { AuthService } from '@/src/services/auth.service';

const { width } = Dimensions.get('window');

export default function OwnerDashboard() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeChart, setActiveChart] = useState(0);
  
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    loadUser();
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, friction: 8, useNativeDriver: true }),
    ]).start();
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

  const userName = currentUser?.full_name || 'Utilisateur';
  const userEmail = currentUser?.email || '';
  const userInitials = getInitials(userName);
  const firstName = userName.split(' ')[0];

  // ✅ Données dynamiques
  const stats = [
    { label: 'Biens actifs', value: '12', icon: 'home', color: COLORS.blue },
    { label: 'Visites ce mois', value: '28', icon: 'event', color: '#4CAF50' },
    { label: 'Revenus', value: formatPrice(2850000), icon: 'attach-money', color: '#FF9800' },
    { label: 'Candidatures', value: '15', icon: 'people', color: '#9C27B0' },
    { label: 'Taux occupation', value: '85%', icon: 'trending-up', color: '#E91E63' },
    { label: 'Paiements en attente', value: '3', icon: 'pending', color: '#FF5722' },
  ];

  // ✅ Données pour les graphiques
  const revenueData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
    datasets: [{
      data: [1200000, 1800000, 1500000, 2200000, 2850000, 3100000],
    }],
  };

  const visitsData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [{
      data: [3, 5, 4, 7, 6, 8, 4],
    }],
  };

  const propertyTypesData = [
    { name: 'Studios', population: 3, color: '#2563EB', legendFontColor: COLORS.grey, legendFontSize: 12 },
    { name: 'Appartements', population: 5, color: '#4CAF50', legendFontColor: COLORS.grey, legendFontSize: 12 },
    { name: 'Duplex', population: 2, color: '#FF9800', legendFontColor: COLORS.grey, legendFontSize: 12 },
    { name: 'Villas', population: 2, color: '#9C27B0', legendFontColor: COLORS.grey, legendFontSize: 12 },
  ];

  const occupancyData = {
    labels: ['Occupé', 'Libre'],
    data: [0.85, 0.15],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    style: { borderRadius: 16 },
    propsForDots: { r: '6', strokeWidth: '2', stroke: '#2563EB' },
  };

  // ✅ Graphiques disponibles
  const charts = [
    {
      id: 'revenue',
      title: 'Revenus mensuels (FCFA)',
      subtitle: 'Évolution sur 6 mois',
      component: (
        <BarChart
          data={revenueData}
          width={width - 60}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          chartConfig={chartConfig}
          style={styles.chart}
          fromZero
          showValuesOnTopOfBars
        />
      ),
    },
    {
      id: 'visits',
      title: 'Visites par jour',
      subtitle: 'Cette semaine',
      component: (
        <LineChart
          data={visitsData}
          width={width - 60}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          fromZero
        />
      ),
    },
    {
      id: 'types',
      title: 'Répartition des biens',
      subtitle: 'Par type de propriété',
      component: (
        <PieChart
          data={propertyTypesData}
          width={width - 60}
          height={220}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
        />
      ),
    },
    {
      id: 'occupancy',
      title: 'Taux d\'occupation',
      subtitle: 'Actuellement',
      component: (
        <ProgressChart
          data={occupancyData}
          width={width - 60}
          height={220}
          chartConfig={chartConfig}
          hideLegend={false}
          style={styles.chart}
        />
      ),
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ✅ HEADER AVEC LOGO */}
        <Animated.View 
          style={[
            styles.header, 
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          <View style={styles.headerLeft}>
            <Image
              source={require('@/src/assets/LogoReine.png')}
              style={styles.headerLogo}
              resizeMode="contain"
            />
            <View>
              <Text style={styles.greeting}>Bonjour,</Text>
              <Text style={styles.name}>{firstName} 👋</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.notificationButton}>
              <MaterialIcons name="notifications-none" size={24} color={COLORS.dark} />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>3</Text>
              </View>
            </Pressable>
            <Pressable 
              style={styles.addButton}
              onPress={() => router.push('/(owner)/add-property')}
            >
              <MaterialIcons name="add" size={24} color={COLORS.white} />
            </Pressable>
          </View>
        </Animated.View>

        {/* ✅ STATS GRID - 6 cartes au lieu de 4 */}
        <Animated.View 
          style={[
            styles.statsGrid, 
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          {stats.map((stat, index) => (
            <Animated.View 
              key={index} 
              style={[
                styles.statCard,
                { 
                  opacity: fadeAnim,
                  transform: [{ 
                    translateY: slideAnim.interpolate({
                      inputRange: [0, 50],
                      outputRange: [0, 50 - index * 10],
                    })
                  }]
                }
              ]}
            >
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <MaterialIcons name={stat.icon as any} size={24} color={stat.color} />
              </View>
              <Text style={styles.statValue} numberOfLines={1}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Animated.View>
          ))}
        </Animated.View>

        {/* ✅ GRAPHIQUES AVEC SCROLL HORIZONTAL */}
        <View style={styles.chartsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Statistiques</Text>
            <View style={styles.chartIndicators}>
              {charts.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.indicator,
                    activeChart === index && styles.indicatorActive,
                  ]}
                />
              ))}
            </View>
          </View>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / (width - 40));
              setActiveChart(index);
            }}
            scrollEventThrottle={16}
          >
            {charts.map((chart) => (
              <View key={chart.id} style={styles.chartContainer}>
                <View style={styles.chartHeader}>
                  <Text style={styles.chartTitle}>{chart.title}</Text>
                  <Text style={styles.chartSubtitle}>{chart.subtitle}</Text>
                </View>
                {chart.component}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ✅ ACTIONS RAPIDES */}
        <Text style={styles.sectionTitle2}>Actions rapides</Text>
        <View style={styles.quickActions}>
          <Pressable
            style={styles.actionButton}
            onPress={() => router.push('/(owner)/add-property')}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#E8F0FE' }]}>
              <MaterialIcons name="add-home" size={28} color={COLORS.blue} />
            </View>
            <Text style={styles.actionText}>Ajouter un bien</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => router.push('/(owner)/applications')}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#E8F5E9' }]}>
              <MaterialIcons name="assignment" size={28} color="#4CAF50" />
            </View>
            <Text style={styles.actionText}>Candidatures</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => router.push('/(owner)/payments')}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#FFF3E0' }]}>
              <MaterialIcons name="payments" size={28} color="#FF9800" />
            </View>
            <Text style={styles.actionText}>Paiements</Text>
          </Pressable>

          <Pressable
            style={styles.actionButton}
            onPress={() => router.push('/(owner)/properties')}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#F3E5F5' }]}>
              <MaterialIcons name="home" size={28} color="#9C27B0" />
            </View>
            <Text style={styles.actionText}>Mes biens</Text>
          </Pressable>
        </View>

        {/* ✅ ACTIVITÉ RÉCENTE */}
        <Text style={styles.sectionTitle2}>Activité récente</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <View style={[styles.activityIcon, { backgroundColor: '#E8F0FE' }]}>
              <MaterialIcons name="event" size={20} color={COLORS.blue} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Nouvelle visite planifiée</Text>
              <Text style={styles.activitySubtitle}>Villa Bonapriso - Demain à 14h</Text>
            </View>
            <Text style={styles.activityTime}>2h</Text>
          </View>

          <View style={styles.activityItem}>
            <View style={[styles.activityIcon, { backgroundColor: '#E8F5E9' }]}>
              <MaterialIcons name="payment" size={20} color="#4CAF50" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Paiement reçu</Text>
              <Text style={styles.activitySubtitle}>{formatPrice(850000)} - Loyer Mars</Text>
            </View>
            <Text style={styles.activityTime}>5h</Text>
          </View>

          <View style={styles.activityItem}>
            <View style={[styles.activityIcon, { backgroundColor: '#FFF3E0' }]}>
              <MaterialIcons name="person-add" size={20} color="#FF9800" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Nouvelle candidature</Text>
              <Text style={styles.activitySubtitle}>Appartement Bastos - Paul Atangana</Text>
            </View>
            <Text style={styles.activityTime}>1j</Text>
          </View>

          <View style={styles.activityItem}>
            <View style={[styles.activityIcon, { backgroundColor: '#FFEBEE' }]}>
              <MaterialIcons name="warning" size={20} color="#F44336" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Loyer en retard</Text>
              <Text style={styles.activitySubtitle}>Studio Akwa - 5 jours de retard</Text>
            </View>
            <Text style={styles.activityTime}>2j</Text>
          </View>
        </View>

        {/* ✅ TÂCHES À FAIRE */}
        <Text style={styles.sectionTitle2}>À faire aujourd hui</Text>
        <View style={styles.tasksCard}>
          <Pressable style={styles.taskItem}>
            <MaterialIcons name="radio-button-unchecked" size={24} color={COLORS.grey} />
            <Text style={styles.taskText}>Confirmer visite Villa Bonapriso</Text>
          </Pressable>
          <Pressable style={styles.taskItem}>
            <MaterialIcons name="radio-button-unchecked" size={24} color={COLORS.grey} />
            <Text style={styles.taskText}>Répondre à 3 candidatures</Text>
          </Pressable>
          <Pressable style={styles.taskItem}>
            <MaterialIcons name="radio-button-unchecked" size={24} color={COLORS.grey} />
            <Text style={styles.taskText}>Envoyer quittance Studio Akwa</Text>
          </Pressable>
        </View>

        <View style={{ height: 120 }} />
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
  headerLeft: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12 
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  greeting: { fontSize: 14, color: COLORS.grey },
  name: { fontSize: 20, fontWeight: 'bold', color: COLORS.dark },
  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.light,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#E91E63',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  notificationBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  addButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.dark,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ✅ STATS
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 20,
  },
  statCard: {
    width: '31%',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
  statLabel: { fontSize: 11, color: COLORS.grey, marginTop: 2 },

  // ✅ CHARTS
  chartsSection: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  chartIndicators: {
    flexDirection: 'row',
    gap: 5,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.light,
  },
  indicatorActive: {
    backgroundColor: COLORS.blue,
    width: 20,
  },
  chartContainer: {
    width: width - 40,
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
  chartHeader: {
    marginBottom: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  chartSubtitle: {
    fontSize: 12,
    color: COLORS.grey,
    marginTop: 2,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },

  // ✅ ACTIONS
  sectionTitle2: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 25,
  },
  actionButton: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    gap: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: COLORS.dark, 
    textAlign: 'center' 
  },

  // ✅ ACTIVITY
  activityCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 25,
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
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: { flex: 1 },
  activityTitle: { fontSize: 14, fontWeight: '600', color: COLORS.dark },
  activitySubtitle: { fontSize: 12, color: COLORS.grey, marginTop: 2 },
  activityTime: { 
    fontSize: 11, 
    color: COLORS.grey, 
    fontWeight: '600' 
  },

  // ✅ TASKS
  tasksCard: {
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
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  taskText: {
    fontSize: 14,
    color: COLORS.dark,
    flex: 1,
  },
});