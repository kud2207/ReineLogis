import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import COLORS from '@/src/consts/color';
import houses from '@/src/constants/houses';
import { formatPrice } from '@/src/utils/format';

export default function OwnerProperties() {
  const router = useRouter();

  const renderProperty = ({ item }: any) => (
    <Pressable style={styles.card}>
      <Image source={item.images[0]} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.location}>{item.neighborhood}, {item.city}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>{formatPrice(item.price)}/mois</Text>
          <View style={[styles.statusBadge, item.isAvailable ? styles.available : styles.unavailable]}>
            <Text style={styles.statusText}>{item.isAvailable ? 'Disponible' : 'Loué'}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes Biens</Text>
        <Pressable
          style={styles.addButton}
          onPress={() => router.push('/(owner)/add-property')}
        >
          <MaterialIcons name="add" size={24} color={COLORS.white} />
        </Pressable>
      </View>

      <FlatList
        data={houses}
        keyExtractor={(item) => item.id}
        renderItem={renderProperty}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.dark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: { width: '100%', height: 150 },
  content: { padding: 15 },
  location: { fontSize: 13, color: COLORS.grey, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: 'bold', color: COLORS.blue },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  available: { backgroundColor: '#E8F5E9' },
  unavailable: { backgroundColor: '#FFEBEE' },
  statusText: { fontSize: 12, fontWeight: '600' },
});