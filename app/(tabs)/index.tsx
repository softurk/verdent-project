import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Divider } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';
import { getMealsByDate } from '../../src/services/mealService';
import { getWaterByDate } from '../../src/services/waterService';
import { getWeightHistory } from '../../src/services/weightService';
import CalorieSummary from '../../src/components/CalorieSummary';
import MacroProgress from '../../src/components/MacroProgress';
import { Meal, WeightEntry } from '../../src/types';

const today = () => new Date().toISOString().split('T')[0];

export default function DashboardScreen() {
  const { user, profile } = useAuth();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [water, setWater] = useState(0);
  const [latestWeight, setLatestWeight] = useState<WeightEntry | null>(null);

  const loadData = async () => {
    if (!user) return;
    const [m, w, wh] = await Promise.all([
      getMealsByDate(user.uid, today()),
      getWaterByDate(user.uid, today()),
      getWeightHistory(user.uid),
    ]);
    setMeals(m);
    setWater(w?.amount || 0);
    setLatestWeight(wh.length > 0 ? wh[wh.length - 1] : null);
  };

  useFocusEffect(useCallback(() => { loadData(); }, [user]));

  const totalCalories = meals.reduce((s, m) => s + m.totalCalories, 0);
  const totalProtein = meals.reduce((s, m) => s + m.totalProtein, 0);
  const totalCarbs = meals.reduce((s, m) => s + m.totalCarbs, 0);
  const totalFat = meals.reduce((s, m) => s + m.totalFat, 0);
  const targetCalories = profile?.targetCalories || 2000;
  const targetWater = profile?.targetWater || 2000;

  return (
    <ScrollView style={styles.container}>
      <Text variant="titleLarge" style={styles.greeting}>
        Merhaba, {profile?.displayName || 'Kullanıcı'}
      </Text>
      <Text variant="bodyMedium" style={styles.date}>
        {new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })}
      </Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.cardTitle}>Günlük Kalori</Text>
          <CalorieSummary consumed={totalCalories} target={targetCalories} />
          <Divider style={styles.divider} />
          <MacroProgress protein={totalProtein} carbs={totalCarbs} fat={totalFat} />
        </Card.Content>
      </Card>

      <View style={styles.row}>
        <Card style={[styles.miniCard, { flex: 1 }]}>
          <Card.Content style={styles.miniContent}>
            <Text variant="labelMedium" style={styles.miniLabel}>Su</Text>
            <Text variant="headlineSmall" style={styles.waterValue}>{water} ml</Text>
            <Text variant="bodySmall" style={styles.miniSub}>/ {targetWater} ml</Text>
          </Card.Content>
        </Card>
        <Card style={[styles.miniCard, { flex: 1 }]}>
          <Card.Content style={styles.miniContent}>
            <Text variant="labelMedium" style={styles.miniLabel}>Kilo</Text>
            <Text variant="headlineSmall" style={styles.weightValue}>
              {latestWeight ? `${latestWeight.value} kg` : '—'}
            </Text>
            {profile?.targetWeight && (
              <Text variant="bodySmall" style={styles.miniSub}>Hedef: {profile.targetWeight} kg</Text>
            )}
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.cardTitle}>Bugünkü Öğünler</Text>
          {meals.length === 0 ? (
            <Text variant="bodyMedium" style={styles.emptyText}>Henüz öğün eklenmedi</Text>
          ) : (
            meals.map((m) => (
              <View key={m.id} style={styles.mealRow}>
                <Text variant="bodyMedium">{m.mealType === 'kahvalti' ? 'Kahvaltı' : m.mealType === 'ogle' ? 'Öğle' : m.mealType === 'aksam' ? 'Akşam' : 'Atıştırma'}</Text>
                <Text variant="bodyMedium" style={styles.mealCal}>{Math.round(m.totalCalories)} kcal</Text>
              </View>
            ))
          )}
        </Card.Content>
      </Card>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  greeting: { fontWeight: 'bold', paddingHorizontal: 16, paddingTop: 16, color: '#333' },
  date: { paddingHorizontal: 16, color: '#888', marginBottom: 16 },
  card: { marginHorizontal: 16, marginBottom: 12, backgroundColor: '#fff', borderRadius: 12 },
  cardTitle: { fontWeight: 'bold', marginBottom: 8 },
  divider: { marginVertical: 8 },
  row: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginBottom: 12 },
  miniCard: { backgroundColor: '#fff', borderRadius: 12 },
  miniContent: { alignItems: 'center', paddingVertical: 16 },
  miniLabel: { color: '#888', marginBottom: 4 },
  waterValue: { fontWeight: 'bold', color: '#2196F3' },
  weightValue: { fontWeight: 'bold', color: '#4CAF50' },
  miniSub: { color: '#aaa', marginTop: 2 },
  emptyText: { color: '#999', textAlign: 'center', paddingVertical: 12 },
  mealRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  mealCal: { fontWeight: '600', color: '#4CAF50' },
});
