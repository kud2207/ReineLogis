import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

const mockMessages: Message[] = [
  { id: '1', text: 'Bonjour, la villa est-elle toujours disponible ?', sender: 'me', time: '10:25' },
  { id: '2', text: 'Bonjour ! Oui, elle est toujours disponible. Souhaitez-vous planifier une visite ?', sender: 'other', time: '10:28' },
  { id: '3', text: 'Oui, ce serait parfait. Quand seriez-vous disponible ?', sender: 'me', time: '10:30' },
];

export default function ChatScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message,
        sender: 'me',
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[
      styles.messageBubble,
      item.sender === 'me' ? styles.myMessage : styles.otherMessage,
    ]}>
      <Text style={[
        styles.messageText,
        item.sender === 'me' && styles.myMessageText,
      ]}>{item.text}</Text>
      <Text style={[
        styles.messageTime,
        item.sender === 'me' ? styles.myMessageTime : styles.otherMessageTime,
      ]}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={20} color={COLORS.dark} />
        </Pressable>
        <Image source={require('@/src/assets/person.jpg')} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.ownerName}>Jean Kamga</Text>
          <Text style={styles.status}>En ligne</Text>
        </View>
        <Pressable style={styles.callButton}>
          <MaterialIcons name="call" size={22} color={COLORS.dark} />
        </Pressable>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={90}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <Pressable style={styles.attachButton}>
            <MaterialIcons name="attach-file" size={24} color={COLORS.grey} />
          </Pressable>
          <TextInput
            style={styles.input}
            placeholder="Écrire un message..."
            placeholderTextColor={COLORS.grey}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <Pressable style={styles.sendButton} onPress={sendMessage}>
            <MaterialIcons name="send" size={22} color={COLORS.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  backButton: { padding: 5, marginRight: 5 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  headerInfo: { flex: 1 },
  ownerName: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark },
  status: { fontSize: 12, color: '#4CAF50' },
  callButton: { padding: 5 },
  messagesList: { padding: 15 },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.blue,
    borderBottomRightRadius: 4,
  },
  otherMessage: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
  },
  messageText: { fontSize: 15, color: COLORS.white },
  myMessageText: { color: COLORS.white },
  messageTime: { fontSize: 11, marginTop: 4, alignSelf: 'flex-end' },
  myMessageTime: { color: 'rgba(255,255,255,0.7)' },
  otherMessageTime: { color: COLORS.grey },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.light,
  },
  attachButton: { padding: 8 },
  input: {
    flex: 1,
    backgroundColor: COLORS.light,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    fontSize: 15,
    color: COLORS.dark,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});