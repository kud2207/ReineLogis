import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';

interface Message {
  id: string;
  text: string;
  sender: 'me' | 'ai';
  time: string;
}

// Suggestions de questions pour l'utilisateur
const QUICK_QUESTIONS = [
  "Est-ce disponible ?",
  "Quel est le prix ?",
  "Quels sont les frais ?",
  "Planifier une visite",
];

export default function ChatScreen() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      text: 'Bonjour ! Je suis Reinelogis AI, votre assistant immobilier. Comment puis-je vous aider aujourd\'hui ?', 
      sender: 'ai', 
      time: 'Maintenant' 
    },
  ]);

  // Logique de réponse de l'IA (Simulée)
  const getAIResponse = (userText: string) => {
    const input = userText.toLowerCase();
    if (input.includes('prix') || input.includes('coûte')) {
      return "Le loyer est de 250.000 FCFA par mois, charges comprises. Souhaitez-vous voir le détail des charges ?";
    }
    if (input.includes('disponible') || input.includes('libre')) {
      return "Bonne nouvelle ! Ce logement est actuellement disponible. Je peux vous mettre en relation avec le propriétaire pour une visite.";
    }
    if (input.includes('visite') || input.includes('voir')) {
      return "Je peux organiser cela. Préférez-vous une visite en semaine ou le week-end ?";
    }
    if (input.includes('frais') || input.includes('caution')) {
      return "La caution est de 2 mois et les frais de dossier s'élèvent à 50.000 FCFA.";
    }
    return "C'est une excellente question. Laissez-moi vérifier les détails avec le propriétaire ou souhaitez-vous que je vous rappelle ?";
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: textToSend,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setMessage('');
    
    // Simuler l'IA qui réfléchit
    setIsTyping(true);
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(textToSend),
        sender: 'ai',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  useEffect(() => {
    // Auto-scroll vers le bas quand un message arrive
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages, isTyping]);

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[
      styles.messageBubble,
      item.sender === 'me' ? styles.myMessage : styles.aiMessage,
    ]}>
      {item.sender === 'ai' && (
        <View style={styles.aiBadge}>
          <MaterialCommunityIcons name="robot" size={12} color={COLORS.white} />
          <Text style={styles.aiBadgeText}>IA</Text>
        </View>
      )}
      <Text style={[
        styles.messageText,
        item.sender === 'me' ? styles.myMessageText : styles.aiMessageText,
      ]}>{item.text}</Text>
      <Text style={styles.messageTime}>{item.time}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header avec identité IA */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={20} color={COLORS.dark} />
        </Pressable>
        <View style={styles.aiAvatar}>
           <MaterialCommunityIcons name="robot-variant" size={28} color={COLORS.white} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.ownerName}>Reinelogis AI</Text>
          <Text style={styles.status}>Assistant intelligent • Actif</Text>
        </View>
        <Pressable style={styles.settingsButton}>
          <MaterialIcons name="info-outline" size={24} color={COLORS.grey} />
        </Pressable>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesList}
          ListFooterComponent={() => isTyping ? (
            <View style={styles.typingContainer}>
              <ActivityIndicator size="small" color={COLORS.blue} />
              <Text style={styles.typingText}>L IA analyse votre demande...</Text>
            </View>
          ) : null}
        />

        {/* Suggestions rapides */}
        <View style={styles.suggestionsContainer}>
          <FlatList
            horizontal
            data={QUICK_QUESTIONS}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <Pressable style={styles.suggestionBtn} onPress={() => handleSend(item)}>
                <Text style={styles.suggestionText}>{item}</Text>
              </Pressable>
            )}
          />
        </View>

        {/* Barre d'input */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Posez-moi une question..."
            placeholderTextColor={COLORS.grey}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <Pressable 
            style={[styles.sendButton, !message.trim() && { opacity: 0.5 }]} 
            onPress={() => handleSend(message)}
          >
            <MaterialIcons name="send" size={22} color={COLORS.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: COLORS.white,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  backButton: { padding: 5 },
  aiAvatar: { 
    width: 44, 
    height: 44, 
    borderRadius: 22, 
    backgroundColor: COLORS.blue, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#E3F2FD'
  },
  headerInfo: { flex: 1 },
  ownerName: { fontSize: 17, fontWeight: '800', color: COLORS.dark },
  status: { fontSize: 12, color: COLORS.blue, fontWeight: '500' },
  settingsButton: { padding: 5 },
  
  messagesList: { padding: 15, paddingBottom: 20 },
  messageBubble: {
    maxWidth: '85%',
    padding: 14,
    borderRadius: 20,
    marginBottom: 12,
    elevation: 1,
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.blue,
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#64B5F6',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginBottom: 6,
  },
  aiBadgeText: { color: COLORS.white, fontSize: 9, fontWeight: 'bold', marginLeft: 3 },
  messageText: { fontSize: 15, lineHeight: 20 },
  myMessageText: { color: COLORS.white },
  aiMessageText: { color: COLORS.dark },
  messageTime: { fontSize: 10, marginTop: 4, alignSelf: 'flex-end', opacity: 0.6 },
  
  typingContainer: { flexDirection: 'row', alignItems: 'center', padding: 10 },
  typingText: { marginLeft: 10, fontSize: 13, color: COLORS.grey, fontStyle: 'italic' },

  suggestionsContainer: { 
    paddingVertical: 10, 
    backgroundColor: 'transparent',
    paddingLeft: 10 
  },
  suggestionBtn: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.light,
  },
  suggestionText: { fontSize: 13, color: COLORS.blue, fontWeight: '600' },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
    color: COLORS.dark,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
});