import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';
import { WeightEntry } from '../types';

interface Props {
  entries: WeightEntry[];
  targetWeight?: number;
}

export default function WeightChart({ entries, targetWeight }: Props) {
  if (entries.length < 2) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyMedium" style={styles.emptyText}>
          Grafik için en az 2 kayıt gerekli
        </Text>
      </View>
    );
  }

  const screenWidth = Dimensions.get('window').width - 32;
  const labels = entries.slice(-10).map((e) => {
    const d = new Date(e.date);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  });
  const values = entries.slice(-10).map((e) => e.value);

  return (
    <View style={styles.container}>
      <LineChart
        data={{
          labels,
          datasets: [
            { data: values, color: () => '#4CAF50', strokeWidth: 2 },
            ...(targetWeight ? [{ data: Array(values.length).fill(targetWeight), color: () => '#FF9800', strokeWidth: 1, withDots: false } as any] : []),
          ],
        }}
        width={screenWidth}
        height={220}
        yAxisSuffix=" kg"
        yAxisLabel=""
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 1,
          color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
          labelColor: () => '#666',
          propsForDots: { r: '4', strokeWidth: '2', stroke: '#4CAF50' },
          propsForBackgroundLines: { stroke: '#eee' },
        }}
        bezier
        style={styles.chart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 8 },
  chart: { borderRadius: 8 },
  empty: { padding: 32, alignItems: 'center' },
  emptyText: { color: '#999' },
});
