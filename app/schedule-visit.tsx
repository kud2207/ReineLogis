import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';

export default function ScheduleVisitScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');

  const dates = ['Aujourd\'hui', 'Demain', 'Dans 2 jours', 'Dans 3 jours'];
  const times = ['09:00', '11:00', '14:00', '16:00', '18:00'];

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Information', 'Veuillez sélectionner une date et une heure');
      return;
    }
    Alert.alert(
      'Visite confirmée !',
      `Votre visite est planifiée le ${selectedDate} à ${selectedTime}`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="arrow-back-ios" size={24} color={COLORS.dark} />
        </Pressable>
        <Text style={styles.title}>Planifier une visite</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Property Info */}
          <View style={styles.propertyCard}>
            <Text style={styles.propertyTitle}>{params.title || 'Villa Moderne'}</Text>
            <Text style={styles.propertyLocation}>{params.location || 'Bonapriso, Douala'}</Text>
          </View>

          {/* Date Selection */}
          <Text style={styles.sectionTitle}>Choisir une date</Text>
          <View style={styles.datesContainer}>
            {dates.map((date, index) => (
              <Pressable
                key={index}
                style={[
                  styles.dateButton,
                  selectedDate === date && styles.dateButtonActive,
                ]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={[
                  styles.dateText,
                  selectedDate === date && styles.dateTextActive,
                ]}>{date}</Text>
              </Pressable>
            ))}
          </View>

          {/* Time Selection */}
          <Text style={styles.sectionTitle}>Choisir une heure</Text>
          <View style={styles.timesContainer}>
            {times.map((time, index) => (
              <Pressable
                key={index}
                style={[
                  styles.timeButton,
                  selectedTime === time && styles.timeButtonActive,
                ]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[
                  styles.timeText,
                  selectedTime === time && styles.timeTextActive,
                ]}>{time}</Text>
              </Pressable>
            ))}
          </View>

          {/* Notes */}
          <Text style={styles.sectionTitle}>Notes (optionnel)</Text>
          <TextInput
            style={styles.notesInput}
            placeholder="Ex: Je viendrai avec mon conjoint..."
            placeholderTextColor={COLORS.grey}
            multiline
            numberOfLines={4}
            value={notes}
            onChangeText={setNotes}
          />

          {/* Confirm Button */}
          <Pressable style={styles.confirmButton} onPress={handleConfirm}>
            <MaterialIcons name="check-circle" size={24} color={COLORS.white} />
            <Text style={styles.confirmButtonText}>Confirmer la visite</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  backButton: { padding: 5 },
  title: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
  content: { padding: 20 },
  propertyCard: {
    backgroundColor: COLORS.light,
    borderRadius: 15,
    padding: 15,
    marginBottom: 25,
  },
  propertyTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.dark, marginBottom: 5 },
  propertyLocation: { fontSize: 14, color: COLORS.grey },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 12,
  },
  datesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },
  dateButton: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: COLORS.light,
  },
  dateButtonActive: { backgroundColor: COLORS.dark },
  dateText: { fontSize: 14, color: COLORS.grey, fontWeight: '500' },
  dateTextActive: { color: COLORS.white },
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 25,
  },
  timeButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: COLORS.light,
  },
  timeButtonActive: { backgroundColor: COLORS.blue },
  timeText: { fontSize: 14, color: COLORS.grey, fontWeight: '500' },
  timeTextActive: { color: COLORS.white },
  notesInput: {
    backgroundColor: COLORS.light,
    borderRadius: 15,
    padding: 15,
    fontSize: 15,
    color: COLORS.dark,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 30,
  },
  confirmButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.dark,
    borderRadius: 15,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});