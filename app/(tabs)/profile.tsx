import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, TextInput, Button, Card, Divider } from 'react-native-paper';
import { useAuth } from '../../src/contexts/AuthContext';

export default function ProfileScreen() {
  const { profile, signOut, updateUserProfile } = useAuth();
  const [name, setName] = useState(profile?.displayName || '');
  const [height, setHeight] = useState(profile?.height?.toString() || '');
  const [targetCal, setTargetCal] = useState(profile?.targetCalories?.toString() || '2000');
  const [targetWater, setTargetWater] = useState(profile?.targetWater?.toString() || '2000');
  const [targetWeight, setTargetWeight] = useState(profile?.targetWeight?.toString() || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    await updateUserProfile({
      displayName: name,
      height: height ? parseFloat(height) : undefined,
      targetCalories: parseInt(targetCal) || 2000,
      targetWater: parseInt(targetWater) || 2000,
      targetWeight: targetWeight ? parseFloat(targetWeight) : undefined,
    });
    Alert.alert('Kaydedildi', 'Profil bilgileriniz güncellendi.');
    setLoading(false);
  };

  const handleSignOut = () => {
    Alert.alert('Çıkış', 'Hesabınızdan çıkış yapmak istiyor musunuz?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: signOut },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Kişisel Bilgiler</Text>
          <TextInput label="Ad Soyad" value={name} onChangeText={setName} mode="outlined" style={styles.input} />
          <TextInput label="E-posta" value={profile?.email || ''} mode="outlined" disabled style={styles.input} />
          <TextInput label="Boy (cm)" value={height} onChangeText={setHeight} keyboardType="numeric" mode="outlined" style={styles.input} />
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.title}>Hedefler</Text>
          <TextInput label="Günlük Kalori Hedefi (kcal)" value={targetCal} onChangeText={setTargetCal} keyboardType="numeric" mode="outlined" style={styles.input} />
          <TextInput label="Günlük Su Hedefi (ml)" value={targetWater} onChangeText={setTargetWater} keyboardType="numeric" mode="outlined" style={styles.input} />
          <TextInput label="Hedef Kilo (kg)" value={targetWeight} onChangeText={setTargetWeight} keyboardType="numeric" mode="outlined" style={styles.input} />
        </Card.Content>
      </Card>

      <Button mode="contained" onPress={handleSave} loading={loading} disabled={loading} style={styles.saveBtn}>
        Kaydet
      </Button>

      <Divider style={styles.divider} />

      <Button mode="outlined" onPress={handleSignOut} textColor="#F44336" style={styles.signOutBtn}>
        Çıkış Yap
      </Button>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAFA' },
  card: { marginHorizontal: 16, marginTop: 16, backgroundColor: '#fff', borderRadius: 12 },
  title: { fontWeight: 'bold', marginBottom: 12 },
  input: { marginBottom: 12 },
  saveBtn: { marginHorizontal: 16, marginTop: 16, paddingVertical: 4 },
  divider: { marginHorizontal: 16, marginTop: 24 },
  signOutBtn: { marginHorizontal: 16, marginTop: 16, borderColor: '#F44336' },
});
