import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';

const mockApplications = [
  {
    id: '1',
    userName: 'Paul Atangana',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Villa Bonapriso',
    date: '15 Mars 2024',
    status: 'pending',
    documents: 3,
  },
  {
    id: '2',
    userName: 'Sophie Mbarga',
    userImage: require('@/src/assets/person.jpg'),
    propertyTitle: 'Appartement Bastos',
    date: '14 Mars 2024',
    status: 'approved',
    documents: 4,
  },
];

export default function ApplicationsScreen() {
  const renderApplication = ({ item }: any) => (
    <Pressable style={styles.card}>
      <Image source={item.userImage} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.userName}>{item.userName}</Text>
        <Text style={styles.propertyTitle}>{item.propertyTitle}</Text>
        <Text style={styles.date}>{item.date} • {item.documents} documents</Text>
      </View>
      <View style={[styles.statusBadge, item.status === 'pending' ? styles.pending : styles.approved]}>
        <Text style={styles.statusText}>
          {item.status === 'pending' ? 'En attente' : 'Approuvée'}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Candidatures reçues</Text>
      </View>
      <FlatList
        data={mockApplications}
        keyExtractor={(item) => item.id}
        renderItem={renderApplication}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingHorizontal: 20, paddingVertical: 15 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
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
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  content: { flex: 1 },
  userName: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark },
  propertyTitle: { fontSize: 13, color: COLORS.blue, marginTop: 2 },
  date: { fontSize: 12, color: COLORS.grey, marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  pending: { backgroundColor: '#FFF3E0' },
  approved: { backgroundColor: '#E8F5E9' },
  statusText: { fontSize: 11, fontWeight: '600' },
});