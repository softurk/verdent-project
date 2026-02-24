import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, IconButton, Chip } from 'react-native-paper';
import { Meal, MEAL_TYPE_LABELS } from '../types';

interface Props {
  meals: Meal[];
  onDelete: (mealId: string) => void;
}

export default function MealList({ meals, onDelete }: Props) {
  if (meals.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyMedium" style={styles.emptyText}>Henüz öğün eklenmedi</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={meals}
      keyExtractor={(item) => item.id}
      scrollEnabled={false}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <Chip compact style={styles.chip}>{MEAL_TYPE_LABELS[item.mealType]}</Chip>
              <Text variant="titleMedium" style={styles.calories}>{Math.round(item.totalCalories)} kcal</Text>
              <IconButton icon="delete-outline" size={20} onPress={() => onDelete(item.id)} />
            </View>
            {item.foods.map((f, i) => (
              <View key={i} style={styles.foodRow}>
                <Text variant="bodySmall" style={styles.foodName}>{f.name} x{f.quantity}</Text>
                <Text variant="bodySmall" style={styles.foodCal}>{Math.round(f.calories * f.quantity)} kcal</Text>
              </View>
            ))}
          </Card.Content>
        </Card>
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: { padding: 32, alignItems: 'center' },
  emptyText: { color: '#999' },
  card: { marginHorizontal: 16, marginVertical: 4, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  chip: { marginRight: 8 },
  calories: { flex: 1, textAlign: 'right', fontWeight: 'bold', color: '#4CAF50' },
  foodRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 },
  foodName: { color: '#555' },
  foodCal: { color: '#888' },
});
