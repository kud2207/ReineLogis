import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';
import { formatPrice } from '@/src/utils/format';

const mockPayments = [
  { id: '1', tenant: 'Paul Atangana', amount: 850000, date: '01 Mars 2024', method: 'MTN MoMo', status: 'completed' },
  { id: '2', tenant: 'Sophie Mbarga', amount: 450000, date: '15 Mars 2024', method: 'Orange Money', status: 'completed' },
  { id: '3', tenant: 'Jean Dupont', amount: 300000, date: '20 Mars 2024', method: 'MTN MoMo', status: 'pending' },
];

export default function PaymentsScreen() {
  const totalRevenue = mockPayments.reduce((sum, p) => sum + p.amount, 0);

  const renderPayment = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <MaterialIcons
          name={item.method.includes('MTN') ? 'phone-android' : 'phone-iphone'}
          size={24}
          color={COLORS.blue}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.tenant}>{item.tenant}</Text>
        <Text style={styles.method}>{item.method} • {item.date}</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={styles.amount}>{formatPrice(item.amount)}</Text>
        <Text style={[styles.status, item.status === 'completed' ? styles.completed : styles.pending]}>
          {item.status === 'completed' ? 'Reçu' : 'En attente'}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Paiements</Text>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Revenus totaux</Text>
        <Text style={styles.totalAmount}>{formatPrice(totalRevenue)}</Text>
      </View>

      <FlatList
        data={mockPayments}
        keyExtractor={(item) => item.id}
        renderItem={renderPayment}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingHorizontal: 20, paddingVertical: 15 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  totalCard: {
    marginHorizontal: 20,
    backgroundColor: COLORS.dark,
    borderRadius: 20,
    padding: 25,
    marginBottom: 20,
  },
  totalLabel: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 8 },
  totalAmount: { fontSize: 32, fontWeight: 'bold', color: COLORS.white },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: { flex: 1 },
  tenant: { fontSize: 15, fontWeight: '600', color: COLORS.dark },
  method: { fontSize: 12, color: COLORS.grey, marginTop: 2 },
  amountContainer: { alignItems: 'flex-end' },
  amount: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark },
  status: { fontSize: 11, marginTop: 2 },
  completed: { color: '#4CAF50' },
  pending: { color: '#FF9800' },
});