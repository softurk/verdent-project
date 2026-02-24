import React, { useState, useMemo } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Searchbar, Text, Portal, Modal, Button, SegmentedButtons, TextInput } from 'react-native-paper';
import { useAuth } from '../../src/contexts/AuthContext';
import { searchFoods } from '../../src/services/foodService';
import { addMeal, calculateMealTotals } from '../../src/services/mealService';
import FoodCard from '../../src/components/FoodCard';
import { Food, Meal, MealFood } from '../../src/types';

const today = () => new Date().toISOString().split('T')[0];

export default function SearchScreen() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState('1');
  const [mealType, setMealType] = useState<Meal['mealType']>('kahvalti');
  const [modalVisible, setModalVisible] = useState(false);

  const results = useMemo(() => searchFoods(query), [query]);

  const handleFoodPress = (food: Food) => {
    setSelectedFood(food);
    setQuantity('1');
    setModalVisible(true);
  };

  const handleAddMeal = async () => {
    if (!user || !selectedFood) return;
    const qty = parseFloat(quantity) || 1;
    const mealFood: MealFood = { ...selectedFood, quantity: qty };
    const totals = calculateMealTotals([mealFood]);

    await addMeal(user.uid, {
      date: today(),
      mealType,
      foods: [mealFood],
      ...totals,
    });

    setModalVisible(false);
    setSelectedFood(null);
    Alert.alert('Eklendi', `${selectedFood.name} öğüne eklendi.`);
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Yemek ara..."
        onChangeText={setQuery}
        value={query}
        style={styles.search}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FoodCard food={item} onPress={handleFoodPress} />}
        ListEmptyComponent={<Text style={styles.empty}>Sonuç bulunamadı</Text>}
        contentContainerStyle={styles.list}
      />

      <Portal>
        <Modal visible={modalVisible} onDismiss={() => setModalVisible(false)} contentContainerStyle={styles.modal}>
          {selectedFood && (
            <>
              <Text variant="titleLarge" style={styles.modalTitle}>{selectedFood.name}</Text>
              <Text variant="bodyMedium" style={styles.modalPortion}>{selectedFood.portion}</Text>
              <Text variant="bodySmall" style={styles.modalCal}>
                {Math.round(selectedFood.calories * (parseFloat(quantity) || 1))} kcal
              </Text>

              <TextInput
                label="Porsiyon"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
                mode="outlined"
                style={styles.input}
              />

              <Text variant="labelLarge" style={styles.mealLabel}>Öğün Seçin</Text>
              <SegmentedButtons
                value={mealType}
                onValueChange={(v) => setMealType(v as Meal['mealType'])}
                buttons={[
                  { value: 'kahvalti', label: 'Kahvaltı' },
                  { value: 'ogle', label: 'Öğle' },
                  { value: 'aksam', label: 'Akşam' },
                  { value: 'atistirma', label: 'Atıştırma' },
                ]}
                style={styles.segment}
              />

              <View style={styles.macroRow}>
                <Text style={[styles.macroText, { color: '#4CAF50' }]}>P: {Math.round(selectedFood.protein * (parseFloat(quantity) || 1))}g</Text>
                <Text style={[styles.macroText, { color: '#FF9800' }]}>K: {Math.round(selectedFood.carbs * (parseFloat(quantity) || 1))}g</Text>
                <Text style={[styles.macroText, { color: '#2196F3' }]}>Y: {Math.round(selectedFood.fat * (parseFloat(quantity) || 1))}g</Text>
              </View>

              <Button mode="contained" onPress={handleAddMeal} style={styles.addButton}>
                Öğüne Ekle
              </Button>
            </>
          )}
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  search: { margin: 16, backgroundColor: '#fff' },
  list: { paddingBottom: 16 },
  empty: { textAlign: 'center', padding: 32, color: '#999' },
  modal: { backgroundColor: '#fff', margin: 24, padding: 24, borderRadius: 16 },
  modalTitle: { fontWeight: 'bold', marginBottom: 4 },
  modalPortion: { color: '#888', marginBottom: 4 },
  modalCal: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50', marginBottom: 16 },
  input: { marginBottom: 16 },
  mealLabel: { marginBottom: 8 },
  segment: { marginBottom: 16 },
  macroRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  macroText: { fontWeight: '600', fontSize: 14 },
  addButton: { paddingVertical: 4 },
});
