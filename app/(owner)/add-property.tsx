import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';
import { CAMEROON_CITIES, PROPERTY_TYPES } from '@/src/constants/cities';

export default function AddPropertyScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');
  const [status, setStatus] = useState<'rent' | 'sale'>('rent');
  const [price, setPrice] = useState('');
  const [city, setCity] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!title || !price || !city) {
      Alert.alert('Erreur', 'Veuillez remplir les champs obligatoires');
      return;
    }
    Alert.alert('Succès', 'Bien ajouté avec succès !', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={24} color={COLORS.dark} />
        </Pressable>
        <Text style={styles.headerTitle}>Ajouter un bien</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.label}>Titre *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Villa moderne à Bonapriso"
          placeholderTextColor={COLORS.grey}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Type de bien *</Text>
        <View style={styles.typesContainer}>
          {PROPERTY_TYPES.map((t) => (
            <Pressable
              key={t.id}
              style={[styles.typeButton, type === t.id && styles.typeButtonActive]}
              onPress={() => setType(t.id)}
            >
              <Text style={[styles.typeText, type === t.id && styles.typeTextActive]}>
                {t.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Statut</Text>
        <View style={styles.statusRow}>
          <Pressable
            style={[styles.statusButton, status === 'rent' && styles.statusButtonActive]}
            onPress={() => setStatus('rent')}
          >
            <Text style={[styles.statusText, status === 'rent' && styles.statusTextActive]}>
              À Louer
            </Text>
          </Pressable>
          <Pressable
            style={[styles.statusButton, status === 'sale' && styles.statusButtonActive]}
            onPress={() => setStatus('sale')}
          >
            <Text style={[styles.statusText, status === 'sale' && styles.statusTextActive]}>
              À Vendre
            </Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Prix (FCFA) *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 500000"
          placeholderTextColor={COLORS.grey}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Ville *</Text>
        <View style={styles.citiesContainer}>
          {CAMEROON_CITIES.map((c) => (
            <Pressable
              key={c.id}
              style={[styles.cityChip, city === c.name && styles.cityChipActive]}
              onPress={() => setCity(c.name)}
            >
              <Text style={[styles.cityText, city === c.name && styles.cityTextActive]}>
                {c.name}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Quartier</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Bonapriso"
          placeholderTextColor={COLORS.grey}
          value={neighborhood}
          onChangeText={setNeighborhood}
        />

        <View style={styles.row}>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Chambres</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              keyboardType="numeric"
              value={bedrooms}
              onChangeText={setBedrooms}
            />
          </View>
          <View style={styles.halfInput}>
            <Text style={styles.label}>Salles de bain</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              keyboardType="numeric"
              value={bathrooms}
              onChangeText={setBathrooms}
            />
          </View>
        </View>

        <Text style={styles.label}>Surface (m²)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 120"
          keyboardType="numeric"
          value={area}
          onChangeText={setArea}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Décrivez votre bien..."
          placeholderTextColor={COLORS.grey}
          multiline
          numberOfLines={4}
          value={description}
          onChangeText={setDescription}
        />

        <Pressable style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>{"Publier l'annonce"}</Text>
        </Pressable>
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
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.dark },
  content: { padding: 20, paddingBottom: 40 },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.dark, marginBottom: 8, marginTop: 15 },
  input: {
    backgroundColor: COLORS.light,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.dark,
  },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  typesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  typeButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.light,
  },
  typeButtonActive: { backgroundColor: COLORS.blue },
  typeText: { fontSize: 13, color: COLORS.grey },
  typeTextActive: { color: COLORS.white, fontWeight: '600' },
  statusRow: { flexDirection: 'row', gap: 10 },
  statusButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.light,
    alignItems: 'center',
  },
  statusButtonActive: { backgroundColor: COLORS.dark },
  statusText: { fontSize: 14, color: COLORS.grey, fontWeight: '500' },
  statusTextActive: { color: COLORS.white },
  citiesContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cityChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: COLORS.light,
  },
  cityChipActive: { backgroundColor: COLORS.dark },
  cityText: { fontSize: 13, color: COLORS.grey },
  cityTextActive: { color: COLORS.white },
  row: { flexDirection: 'row', gap: 10 },
  halfInput: { flex: 1 },
  submitButton: {
    backgroundColor: COLORS.dark,
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 25,
  },
  submitButtonText: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
});