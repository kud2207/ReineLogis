import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';

interface Conversation {
  id: string;
  propertyName: string;
  ownerName: string;
  ownerImage: any;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  propertyImage: any;
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    propertyName: 'Villa Moderne à Bonapriso',
    ownerName: 'Jean Kamga',
    ownerImage: require('@/src/assets/person.jpg'),
    lastMessage: 'Bonjour, la villa est-elle toujours disponible ?',
    lastMessageTime: '10:30',
    unreadCount: 2,
    propertyImage: require('@/src/assets/house1.jpg'),
  },
  {
    id: '2',
    propertyName: 'Appartement Bastos',
    ownerName: 'Marie Ngo Biyong',
    ownerImage: require('@/src/assets/person.jpg'),
    lastMessage: 'D\'accord, je vous envoie les documents.',
    lastMessageTime: 'Hier',
    unreadCount: 0,
    propertyImage: require('@/src/assets/house2.jpg'),
  },
  {
    id: '3',
    propertyName: 'Studio Akwa',
    ownerName: 'Jean Kamga',
    ownerImage: require('@/src/assets/person.jpg'),
    lastMessage: 'Merci pour votre visite !',
    lastMessageTime: 'Lun',
    unreadCount: 0,
    propertyImage: require('@/src/assets/house3.jpg'),
  },
];

export default function MessagesScreen() {
  const router = useRouter();

  const renderConversation = ({ item }: { item: Conversation }) => (
    <Pressable
      style={styles.conversationCard}
      onPress={() => router.push({ pathname: '/chat', params: { conversationId: item.id } })}
    >
      <Image source={item.propertyImage} style={styles.propertyImage} />
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.ownerName} numberOfLines={1}>{item.ownerName}</Text>
          <Text style={styles.time}>{item.lastMessageTime}</Text>
        </View>
        <Text style={styles.propertyName} numberOfLines={1}>{item.propertyName}</Text>
        <View style={styles.messageRow}>
          <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
          {item.unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <Pressable>
          <MaterialIcons name="search" size={24} color={COLORS.dark} />
        </Pressable>
      </View>

      <FlatList
        data={mockConversations}
        keyExtractor={(item) => item.id}
        renderItem={renderConversation}
        contentContainerStyle={styles.listContent}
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
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.dark },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  conversationCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  propertyImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },
  conversationContent: { flex: 1 },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  ownerName: { fontSize: 15, fontWeight: 'bold', color: COLORS.dark, flex: 1 },
  time: { fontSize: 12, color: COLORS.grey },
  propertyName: { fontSize: 13, color: COLORS.blue, marginBottom: 4 },
  messageRow: { flexDirection: 'row', alignItems: 'center' },
  lastMessage: { fontSize: 13, color: COLORS.grey, flex: 1 },
  badge: {
    backgroundColor: COLORS.blue,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeText: { color: COLORS.white, fontSize: 11, fontWeight: 'bold' },
});