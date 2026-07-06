import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '@/src/consts/color';
import { CAMEROON_CITIES, PROPERTY_TYPES } from '@/src/constants/cities';

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: any) => void;
}

export default function FilterModal({ visible, onClose, onApply }: FilterModalProps) {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minBedrooms, setMinBedrooms] = useState('');

  const handleApply = () => {
    onApply({
      city: selectedCity,
      type: selectedType,
      minPrice: minPrice ? parseInt(minPrice) : null,
      maxPrice: maxPrice ? parseInt(maxPrice) : null,
      minBedrooms: minBedrooms ? parseInt(minBedrooms) : null,
    });
    onClose();
  };

  const handleReset = () => {
    setSelectedCity('');
    setSelectedType('');
    setMinPrice('');
    setMaxPrice('');
    setMinBedrooms('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.content} onPress={() => {}}>
          <View style={styles.header}>
            <Text style={styles.title}>Filtres de recherche</Text>
            <Pressable onPress={onClose}>
              <MaterialIcons name="close" size={24} color={COLORS.dark} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Ville */}
            <Text style={styles.label}>Ville</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsContainer}>
              {CAMEROON_CITIES.map((city) => (
                <Pressable
                  key={city.id}
                  style={[styles.chip, selectedCity === city.name && styles.chipActive]}
                  onPress={() => setSelectedCity(city.name)}
                >
                  <Text style={[styles.chipText, selectedCity === city.name && styles.chipTextActive]}>
                    {city.name}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Type de bien */}
            <Text style={styles.label}>Type de bien</Text>
            <View style={styles.typesContainer}>
              {PROPERTY_TYPES.map((type) => (
                <Pressable
                  key={type.id}
                  style={[styles.typeButton, selectedType === type.id && styles.typeButtonActive]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <MaterialIcons
                    name={type.icon as any}
                    size={24}
                    color={selectedType === type.id ? COLORS.white : COLORS.dark}
                  />
                  <Text style={[styles.typeText, selectedType === type.id && styles.typeTextActive]}>
                    {type.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Prix */}
            <Text style={styles.label}>Budget (FCFA)</Text>
            <View style={styles.priceRow}>
              <TextInput
                style={styles.priceInput}
                placeholder="Min"
                placeholderTextColor={COLORS.grey}
                keyboardType="numeric"
                value={minPrice}
                onChangeText={setMinPrice}
              />
              <Text style={styles.priceSeparator}>-</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="Max"
                placeholderTextColor={COLORS.grey}
                keyboardType="numeric"
                value={maxPrice}
                onChangeText={setMaxPrice}
              />
            </View>

            {/* Chambres */}
            <Text style={styles.label}>Nombre de chambres minimum</Text>
            <View style={styles.bedroomsRow}>
              {[0, 1, 2, 3, 4, 5].map((num) => (
                <Pressable
                  key={num}
                  style={[
                    styles.bedroomButton,
                    minBedrooms === num.toString() && styles.bedroomButtonActive,
                  ]}
                  onPress={() => setMinBedrooms(num.toString())}
                >
                  <Text style={[
                    styles.bedroomText,
                    minBedrooms === num.toString() && styles.bedroomTextActive,
                  ]}>
                    {num === 0 ? 'Studio' : `${num}+`}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>

          {/* Boutons */}
          <View style={styles.footer}>
            <Pressable style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.resetButtonText}>Réinitialiser</Text>
            </Pressable>
            <Pressable style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyButtonText}>Appliquer</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.dark },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 10,
    marginTop: 15,
  },
  chipsContainer: { marginBottom: 10 },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.light,
    marginRight: 10,
  },
  chipActive: { backgroundColor: COLORS.dark },
  chipText: { fontSize: 14, color: COLORS.grey, fontWeight: '500' },
  chipTextActive: { color: COLORS.white },
  typesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 15,
    backgroundColor: COLORS.light,
  },
  typeButtonActive: { backgroundColor: COLORS.blue },
  typeText: { fontSize: 14, color: COLORS.dark, fontWeight: '500' },
  typeTextActive: { color: COLORS.white },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  priceInput: {
    flex: 1,
    backgroundColor: COLORS.light,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.dark,
  },
  priceSeparator: { fontSize: 18, color: COLORS.grey },
  bedroomsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  bedroomButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.light,
  },
  bedroomButtonActive: { backgroundColor: COLORS.dark },
  bedroomText: { fontSize: 14, color: COLORS.grey, fontWeight: '500' },
  bedroomTextActive: { color: COLORS.white },
  footer: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 25,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.light,
  },
  resetButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 15,
    backgroundColor: COLORS.light,
    alignItems: 'center',
  },
  resetButtonText: { fontSize: 16, fontWeight: '600', color: COLORS.dark },
  applyButton: {
    flex: 2,
    paddingVertical: 15,
    borderRadius: 15,
    backgroundColor: COLORS.dark,
    alignItems: 'center',
  },
  applyButtonText: { fontSize: 16, fontWeight: '600', color: COLORS.white },
});