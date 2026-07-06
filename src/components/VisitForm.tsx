import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';

interface VisitFormProps {
  propertyTitle: string;
  onSubmit: (data: { date: string; time: string; notes: string }) => void;
}

export default function VisitForm({ propertyTitle, onSubmit }: VisitFormProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');

  const dates = ["Aujourd'hui", 'Demain', 'Dans 2 jours', 'Dans 3 jours'];
  const times = ['09:00', '11:00', '14:00', '16:00', '18:00'];

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime) {
      Alert.alert('Information', 'Veuillez sélectionner une date et une heure');
      return;
    }
    onSubmit({ date: selectedDate, time: selectedTime, notes });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.propertyTitle}>{propertyTitle}</Text>

      <Text style={styles.label}>Choisir une date</Text>
      <View style={styles.datesContainer}>
        {dates.map((date, index) => (
          <Pressable
            key={index}
            style={[styles.dateButton, selectedDate === date && styles.dateButtonActive]}
            onPress={() => setSelectedDate(date)}
          >
            <Text style={[styles.dateText, selectedDate === date && styles.dateTextActive]}>
              {date}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Choisir une heure</Text>
      <View style={styles.timesContainer}>
        {times.map((time, index) => (
          <Pressable
            key={index}
            style={[styles.timeButton, selectedTime === time && styles.timeButtonActive]}
            onPress={() => setSelectedTime(time)}
          >
            <Text style={[styles.timeText, selectedTime === time && styles.timeTextActive]}>
              {time}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Notes (optionnel)</Text>
      <TextInput
        style={styles.notesInput}
        placeholder="Ex: Je viendrai avec mon conjoint..."
        placeholderTextColor={COLORS.grey}
        multiline
        numberOfLines={3}
        value={notes}
        onChangeText={setNotes}
      />

      <Pressable style={styles.submitButton} onPress={handleSubmit}>
        <MaterialIcons name="check-circle" size={24} color={COLORS.white} />
        <Text style={styles.submitButtonText}>Confirmer la visite</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  propertyTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark, marginBottom: 20 },
  label: { fontSize: 15, fontWeight: '600', color: COLORS.dark, marginBottom: 10, marginTop: 15 },
  datesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  dateButton: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: COLORS.light,
  },
  dateButtonActive: { backgroundColor: COLORS.dark },
  dateText: { fontSize: 14, color: COLORS.grey, fontWeight: '500' },
  dateTextActive: { color: COLORS.white },
  timesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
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
    minHeight: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.dark,
    borderRadius: 15,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 25,
  },
  submitButtonText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
});