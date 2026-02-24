import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { useFocusEffect } from 'expo-router';
import { useAuth } from '../../src/contexts/AuthContext';
import { getWaterByDate, addWaterGlass, removeLastGlass } from '../../src/services/waterService';
import WaterProgress from '../../src/components/WaterProgress';

const today = () => new Date().toISOString().split('T')[0];

export default function WaterScreen() {
  const { user, profile } = useAuth();
  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(false);
  const targetWater = profile?.targetWater || 2000;

  const loadData = async () => {
    if (!user) return;
    const w = await getWaterByDate(user.uid, today());
    setAmount(w?.amount || 0);
  };

  useFocusEffect(useCallback(() => { loadData(); }, [user]));

  const handleAdd = async (ml: number) => {
    if (!user) return;
    setLoading(true);
    const entry = await addWaterGlass(user.uid, today(), ml);
    setAmount(entry.amount);
    setLoading(false);
  };

  const handleRemove = async () => {
    if (!user || amount <= 0) return;
    setLoading(true);
    const entry = await removeLastGlass(user.uid, today());
    setAmount(entry.amount);
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Günlük Su Takibi</Text>
          <WaterProgress current={amount} target={targetWater} />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Su Ekle</Text>
          <View style={styles.buttonRow}>
            <Button mode="outlined" onPress={() => handleAdd(200)} disabled={loading} style={styles.btn}>
              +1 Bardak (200ml)
            </Button>
            <Button mode="outlined" onPress={() => handleAdd(500)} disabled={loading} style={styles.btn}>
              +Şişe (500ml)
            </Button>
          </View>
          <View style={styles.buttonRow}>
            <Button mode="outlined" onPress={() => handleAdd(100)} disabled={loading} style={styles.btn}>
              +100 ml
            </Button>
            <Button mode="outlined" onPress={() => handleAdd(330)} disabled={loading} style={styles.btn}>
              +330 ml
            </Button>
          </View>
          <Button mode="text" onPress={handleRemove} disabled={loading || amount <= 0} textColor="#F44336" style={styles.removeBtn}>
            Son Bardağı Geri Al
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Bilgi</Text>
          <Text variant="bodyMedium" style={styles.info}>
            Günlük su ihtiyacınız yaklaşık {targetWater} ml ({Math.round(targetWater / 200)} bardak).
            Yeterli su içmek metabolizmanızı hızlandırır ve diyet sürecinizi destekler.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  card: { marginHorizontal: 16, marginTop: 16, backgroundColor: '#fff', borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 8 },
  buttonRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  btn: { flex: 1 },
  removeBtn: { marginTop: 8 },
  info: { color: '#666', lineHeight: 22 },
});
