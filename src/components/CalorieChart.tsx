import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import { BarChart } from 'react-native-chart-kit';

interface Props {
  data: { label: string; value: number }[];
  target?: number;
}

export default function CalorieChart({ data, target }: Props) {
  if (data.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyMedium" style={styles.emptyText}>Grafik verisi yok</Text>
      </View>
    );
  }

  const screenWidth = Dimensions.get('window').width - 32;

  return (
    <View style={styles.container}>
      <BarChart
        data={{
          labels: data.map((d) => d.label),
          datasets: [{ data: data.map((d) => d.value) }],
        }}
        width={screenWidth}
        height={200}
        yAxisSuffix=""
        yAxisLabel=""
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
          labelColor: () => '#666',
          barPercentage: 0.6,
          propsForBackgroundLines: { stroke: '#eee' },
        }}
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
