import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LineChart, PieChart } from 'react-native-chart-kit';
import COLORS from '@/src/consts/color';
import { formatPrice } from '@/src/utils/format';

const { width } = Dimensions.get('window');

const mockPayments = [
  { 
    id: '1', 
    tenant: 'Paul Atangana', 
    property: 'Villa Bonapriso',
    amount: 850000, 
    date: '2024-03-01', 
    method: 'MTN MoMo', 
    status: 'completed',
  },
  { 
    id: '2', 
    tenant: 'Sophie Mbarga', 
    property: 'Appartement Bastos',
    amount: 450000, 
    date: '2024-03-15', 
    method: 'Orange Money', 
    status: 'completed',
  },
  { 
    id: '3', 
    tenant: 'Jean Dupont', 
    property: 'Studio Akwa',
    amount: 300000, 
    date: '2024-03-20', 
    method: 'MTN MoMo', 
    status: 'pending',
  },
  { 
    id: '4', 
    tenant: 'Marie Nkomo', 
    property: 'Duplex Deïdo',
    amount: 1200000, 
    date: '2024-02-01', 
    method: 'Orange Money', 
    status: 'completed',
  },
  { 
    id: '5', 
    tenant: 'Pierre Essomba', 
    property: 'Villa Limbé',
    amount: 2000000, 
    date: '2024-02-15', 
    method: 'MTN MoMo', 
    status: 'completed',
  },
  { 
    id: '6', 
    tenant: 'Claire Biya', 
    property: 'Appartement Hippodrome',
    amount: 350000, 
    date: '2024-01-01', 
    method: 'Orange Money', 
    status: 'completed',
  },
];

export default function PaymentsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('3months');
  const [activeChart, setActiveChart] = useState(0);

  const filteredPayments = mockPayments;
  const totalRevenue = filteredPayments.reduce((sum, p) => sum + p.amount, 0);
  const completedPayments = filteredPayments.filter(p => p.status === 'completed');
  const pendingPayments = filteredPayments.filter(p => p.status === 'pending');
  const completedAmount = completedPayments.reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = pendingPayments.reduce((sum, p) => sum + p.amount, 0);

  // ✅ LineChart simplifié
  const lineChartData = {
    labels: ['Oct', 'Nov', 'Déc', 'Jan', 'Fév', 'Mar'],
    datasets: [{
      data: [850000, 1200000, 950000, 1450000, 1650000, 1600000],
    }],
  };

  // ✅ PieChart 1 - Méthodes de paiement (données statiques pour tester)
  const methodData = [
    { 
      name: 'MTN', 
      population: 60, 
      color: '#FFC107', 
      legendFontColor: '#666', 
      legendFontSize: 12 
    },
    { 
      name: 'Orange', 
      population: 40, 
      color: '#FF5722', 
      legendFontColor: '#666', 
      legendFontSize: 12 
    },
  ];

  // ✅ PieChart 2 - Statut des paiements (données statiques pour tester)
  const statusData = [
    { 
      name: 'Reçu', 
      population: 85, 
      color: '#4CAF50', 
      legendFontColor: '#666', 
      legendFontSize: 12 
    },
    { 
      name: 'En attente', 
      population: 15, 
      color: '#FF9800', 
      legendFontColor: '#666', 
      legendFontSize: 12 
    },
  ];

  const chartConfig = {
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    propsForDots: {
      r: '5',
      strokeWidth: '2',
      stroke: '#2563EB',
    },
  };

  const charts = [
    {
      id: 'revenue',
      title: 'Évolution des revenus',
      subtitle: '6 derniers mois',
      component: (
        <LineChart
          data={lineChartData}
          width={width - 80}
          height={220}
          chartConfig={{
            ...chartConfig,
            decimalPlaces: 0,
            formatYLabel: (value) => {
              const num = parseFloat(value);
              if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
              if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
              return value;
            },
          }}
          bezier
          style={styles.chart}
          fromZero
        />
      ),
    },
    {
      id: 'methods',
      title: 'Méthodes de paiement',
      subtitle: 'Répartition',
      component: (
        <PieChart
          data={methodData}
          width={width - 80}
          height={200}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="8"
          absolute={false}
        />
      ),
    },
    {
      id: 'status',
      title: 'Statut des paiements',
      subtitle: 'Reçus vs En attente',
      component: (
        <PieChart
          data={statusData}
          width={width - 80}
          height={200}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="8"
          absolute={false}
        />
      ),
    },
  ];

  const periods = [
    { id: 'month', label: 'Ce mois' },
    { id: '3months', label: '3 mois' },
    { id: '6months', label: '6 mois' },
    { id: 'year', label: '1 an' },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.title}>Paiements</Text>
            <Text style={styles.subtitle}>Suivi de vos revenus</Text>
          </View>
          <Pressable style={styles.filterButton}>
            <MaterialIcons name="filter-list" size={24} color={COLORS.dark} />
          </Pressable>
        </View>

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

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#E8F5E9' }]}>
              <MaterialIcons name="account-balance-wallet" size={24} color="#4CAF50" />
            </View>
            <Text style={styles.statValue}>{formatPrice(completedAmount)}</Text>
            <Text style={styles.statLabel}>Total reçu</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#FFF3E0' }]}>
              <MaterialIcons name="pending" size={24} color="#FF9800" />
            </View>
            <Text style={styles.statValue}>{formatPrice(pendingAmount)}</Text>
            <Text style={styles.statLabel}>En attente</Text>
          </View>

          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: '#E8F0FE' }]}>
              <MaterialIcons name="receipt-long" size={24} color={COLORS.blue} />
            </View>
            <Text style={styles.statValue}>{filteredPayments.length}</Text>
            <Text style={styles.statLabel}>Transactions</Text>
          </View>
        </View>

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

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Historique des paiements</Text>
          <Text style={styles.listCount}>{filteredPayments.length} transactions</Text>
        </View>

        <View style={styles.list}>
          {filteredPayments.map((payment) => (
            <View key={payment.id} style={styles.card}>
              <View style={[
                styles.iconContainer, 
                { backgroundColor: payment.method.includes('MTN') ? '#FFF3E0' : '#FBE9E7' }
              ]}>
                <MaterialIcons
                  name={payment.method.includes('MTN') ? 'phone-android' : 'phone-iphone'}
                  size={24}
                  color={payment.method.includes('MTN') ? '#FFC107' : '#FF5722'}
                />
              </View>
              <View style={styles.content}>
                <Text style={styles.tenant}>{payment.tenant}</Text>
                <Text style={styles.property}>{payment.property}</Text>
                <Text style={styles.method}>
                  {payment.method} • {formatDate(payment.date)}
                </Text>
              </View>
              <View style={styles.amountContainer}>
                <Text style={styles.amount}>{formatPrice(payment.amount)}</Text>
                <View style={[
                  styles.statusBadge, 
                  payment.status === 'completed' ? styles.completedBadge : styles.pendingBadge
                ]}>
                  <Text style={[
                    styles.status, 
                    payment.status === 'completed' ? styles.completed : styles.pending
                  ]}>
                    {payment.status === 'completed' ? 'Reçu' : 'En attente'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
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
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 25,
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
  statValue: { fontSize: 14, fontWeight: 'bold', color: COLORS.dark, marginBottom: 4 },
  statLabel: { fontSize: 11, color: COLORS.grey },
  chartsSection: { marginBottom: 25 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
  chartIndicators: { flexDirection: 'row', gap: 5 },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.light,
  },
  indicatorActive: { backgroundColor: COLORS.blue, width: 20 },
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
  chartHeader: { marginBottom: 10 },
  chartTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
  chartSubtitle: { fontSize: 12, color: COLORS.grey, marginTop: 2 },
  chart: { borderRadius: 16, marginVertical: 8 },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  listTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
  listCount: { fontSize: 13, color: COLORS.grey },
  list: { paddingHorizontal: 20, paddingBottom: 20, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: { flex: 1 },
  tenant: { fontSize: 15, fontWeight: '600', color: COLORS.dark },
  property: { fontSize: 12, color: COLORS.blue, marginTop: 2 },
  method: { fontSize: 11, color: COLORS.grey, marginTop: 2 },
  amountContainer: { alignItems: 'flex-end' },
  amount: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginTop: 4,
  },
  completedBadge: { backgroundColor: '#E8F5E9' },
  pendingBadge: { backgroundColor: '#FFF3E0' },
  status: { fontSize: 10, fontWeight: '600' },
  completed: { color: '#4CAF50' },
  pending: { color: '#FF9800' },
});