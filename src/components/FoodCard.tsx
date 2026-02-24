import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card } from 'react-native-paper';
import { Food } from '../types';

interface Props {
  food: Food;
  onPress: (food: Food) => void;
}

export default function FoodCard({ food, onPress }: Props) {
  return (
    <TouchableOpacity onPress={() => onPress(food)}>
      <Card style={styles.card}>
        <Card.Content style={styles.content}>
          <View style={styles.left}>
            <Text variant="titleSmall" numberOfLines={1}>{food.name}</Text>
            <Text variant="bodySmall" style={styles.portion}>{food.portion}</Text>
            <Text variant="labelSmall" style={styles.category}>{food.category}</Text>
          </View>
          <View style={styles.right}>
            <Text variant="titleMedium" style={styles.calories}>{food.calories}</Text>
            <Text variant="bodySmall" style={styles.kcal}>kcal</Text>
          </View>
        </Card.Content>
        <View style={styles.macros}>
          <Text variant="labelSmall" style={[styles.macro, { color: '#4CAF50' }]}>P: {food.protein}g</Text>
          <Text variant="labelSmall" style={[styles.macro, { color: '#FF9800' }]}>K: {food.carbs}g</Text>
          <Text variant="labelSmall" style={[styles.macro, { color: '#2196F3' }]}>Y: {food.fat}g</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginVertical: 4, backgroundColor: '#fff' },
  content: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  left: { flex: 1, marginRight: 12 },
  portion: { color: '#888', marginTop: 2 },
  category: { color: '#aaa', marginTop: 2 },
  right: { alignItems: 'center' },
  calories: { fontWeight: 'bold', color: '#4CAF50' },
  kcal: { color: '#888' },
  macros: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, gap: 16 },
  macro: { fontWeight: '600' },
});
