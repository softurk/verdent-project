import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Card, DataTable, IconButton } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';
import { addWeight, getWeightHistory, deleteWeight } from '../../src/services/weightService';
import WeightChart from '../../src/components/WeightChart';
import { WeightEntry } from '../../src/types';

const today = () => new Date().toISOString().split('T')[0];

export default function WeightScreen() {
  const { user, profile } = useAuth();
  const [entries, setEntries] = useState<WeightEntry[]>([]);
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    if (!user) return;
    const data = await getWeightHistory(user.uid);
    setEntries(data);
  };

  useFocusEffect(useCallback(() => { loadData(); }, [user]));

  const handleAdd = async () => {
    if (!user || !weight) return;
    const val = parseFloat(weight);
    if (isNaN(val) || val < 20 || val > 300) {
      Alert.alert('Hata', 'Geçerli bir kilo değeri girin (20-300 kg).');
      return;
    }
    setLoading(true);
    await addWeight(user.uid, { date: today(), value: val, note: note || undefined });
    setWeight('');
    setNote('');
    await loadData();
    setLoading(false);
  };

  const handleDelete = (date: string) => {
    if (!user) return;
    Alert.alert('Sil', 'Bu kaydı silmek istiyor musunuz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: async () => { await deleteWeight(user.uid, date); loadData(); } },
    ]);
  };

  const latest = entries.length > 0 ? entries[entries.length - 1] : null;
  const change = entries.length >= 2 ? entries[entries.length - 1].value - entries[entries.length - 2].value : null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.row}>
        <Card style={[styles.miniCard, { flex: 1 }]}>
          <Card.Content style={styles.center}>
            <Text variant="labelMedium" style={styles.label}>Mevcut</Text>
            <Text variant="headlineSmall" style={styles.value}>{latest ? `${latest.value} kg` : '—'}</Text>
          </Card.Content>
        </Card>
        <Card style={[styles.miniCard, { flex: 1 }]}>
          <Card.Content style={styles.center}>
            <Text variant="labelMedium" style={styles.label}>Hedef</Text>
            <Text variant="headlineSmall" style={styles.value}>{profile?.targetWeight ? `${profile.targetWeight} kg` : '—'}</Text>
          </Card.Content>
        </Card>
        <Card style={[styles.miniCard, { flex: 1 }]}>
          <Card.Content style={styles.center}>
            <Text variant="labelMedium" style={styles.label}>Değişim</Text>
            <Text variant="headlineSmall" style={[styles.value, { color: change !== null ? (change > 0 ? '#F44336' : '#4CAF50') : '#333' }]}>
              {change !== null ? `${change > 0 ? '+' : ''}${change.toFixed(1)}` : '—'}
            </Text>
          </Card.Content>
        </Card>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Kilo Grafiği</Text>
          <WeightChart entries={entries} targetWeight={profile?.targetWeight} />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Kilo Ekle</Text>
          <TextInput
            label="Kilo (kg)"
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
            mode="outlined"
            style={styles.input}
          />
          <TextInput
            label="Not (opsiyonel)"
            value={note}
            onChangeText={setNote}
            mode="outlined"
            style={styles.input}
          />
          <Button mode="contained" onPress={handleAdd} loading={loading} disabled={loading || !weight}>
            Kaydet
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Geçmiş</Text>
          <DataTable>
            <DataTable.Header>
              <DataTable.Title>Tarih</DataTable.Title>
              <DataTable.Title numeric>Kilo</DataTable.Title>
              <DataTable.Title numeric>Sil</DataTable.Title>
            </DataTable.Header>
            {[...entries].reverse().slice(0, 10).map((e) => (
              <DataTable.Row key={e.date}>
                <DataTable.Cell>{new Date(e.date).toLocaleDateString('tr-TR')}</DataTable.Cell>
                <DataTable.Cell numeric>{e.value} kg</DataTable.Cell>
                <DataTable.Cell numeric>
                  <IconButton icon="delete-outline" size={18} onPress={() => handleDelete(e.date)} />
                </DataTable.Cell>
              </DataTable.Row>
            ))}
          </DataTable>
        </Card.Content>
      </Card>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  row: { flexDirection: 'row', paddingHorizontal: 16, paddingTop: 16, gap: 8 },
  miniCard: { backgroundColor: '#fff', borderRadius: 12 },
  center: { alignItems: 'center', paddingVertical: 12 },
  label: { color: '#888' },
  value: { fontWeight: 'bold', marginTop: 4 },
  card: { marginHorizontal: 16, marginTop: 16, backgroundColor: '#fff', borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 8 },
  input: { marginBottom: 12 },
});
