import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, FAB, SegmentedButtons, Card } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';
import { getMealsByDate, deleteMeal } from '../../src/services/mealService';
import MealList from '../../src/components/MealList';
import CalorieChart from '../../src/components/CalorieChart';
import { Meal } from '../../src/types';

const today = () => new Date().toISOString().split('T')[0];

const getWeekDates = () => {
  const dates = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
};

export default function MealsScreen() {
  const { user } = useAuth();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [view, setView] = useState('today');
  const [weekData, setWeekData] = useState<{ label: string; value: number }[]>([]);

  const loadData = async () => {
    if (!user) return;
    const m = await getMealsByDate(user.uid, today());
    setMeals(m);

    const dates = getWeekDates();
    const weekPromises = dates.map((d) => getMealsByDate(user.uid, d));
    const weekMeals = await Promise.all(weekPromises);
    const week = dates.map((d, i) => ({
      label: new Date(d).toLocaleDateString('tr-TR', { weekday: 'short' }),
      value: weekMeals[i].reduce((s, ml) => s + ml.totalCalories, 0),
    }));
    setWeekData(week);
  };

  useFocusEffect(useCallback(() => { loadData(); }, [user]));

  const handleDelete = async (mealId: string) => {
    if (!user) return;
    Alert.alert('Öğünü Sil', 'Bu öğünü silmek istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          await deleteMeal(user.uid, mealId);
          loadData();
        },
      },
    ]);
  };

  const totalToday = meals.reduce((s, m) => s + m.totalCalories, 0);

  return (
    <ScrollView style={styles.container}>
      <SegmentedButtons
        value={view}
        onValueChange={setView}
        buttons={[
          { value: 'today', label: 'Bugün' },
          { value: 'week', label: 'Haftalık' },
        ]}
        style={styles.segment}
      />

      {view === 'today' ? (
        <>
          <Card style={styles.summaryCard}>
            <Card.Content style={styles.summaryRow}>
              <Text variant="bodyMedium">Bugün toplam:</Text>
              <Text variant="titleLarge" style={styles.totalCal}>{Math.round(totalToday)} kcal</Text>
            </Card.Content>
          </Card>
          <MealList meals={meals} onDelete={handleDelete} />
        </>
      ) : (
        <CalorieChart data={weekData} />
      )}
      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  segment: { margin: 16 },
  summaryCard: { marginHorizontal: 16, marginBottom: 12, backgroundColor: '#fff' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalCal: { fontWeight: 'bold', color: '#4CAF50' },
});
