import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, ProgressBar } from 'react-native-paper';

interface Props {
  protein: number;
  carbs: number;
  fat: number;
}

export default function MacroProgress({ protein, carbs, fat }: Props) {
  const total = protein + carbs + fat || 1;

  const macros = [
    { label: 'Protein', value: protein, color: '#4CAF50', target: 'g' },
    { label: 'Karbonhidrat', value: carbs, color: '#FF9800', target: 'g' },
    { label: 'Yağ', value: fat, color: '#2196F3', target: 'g' },
  ];

  return (
    <View style={styles.container}>
      {macros.map((m) => (
        <View key={m.label} style={styles.row}>
          <View style={styles.labelRow}>
            <View style={[styles.dot, { backgroundColor: m.color }]} />
            <Text variant="bodyMedium">{m.label}</Text>
            <Text variant="bodySmall" style={styles.value}>{Math.round(m.value)}{m.target}</Text>
          </View>
          <ProgressBar
            progress={m.value / total}
            color={m.color}
            style={styles.bar}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 8 },
  row: { marginBottom: 12 },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  value: { marginLeft: 'auto', color: '#666' },
  bar: { height: 8, borderRadius: 4 },
});
