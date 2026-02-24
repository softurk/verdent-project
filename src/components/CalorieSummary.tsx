import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, ProgressBar } from 'react-native-paper';
import Svg, { Circle } from 'react-native-svg';

interface Props {
  consumed: number;
  target: number;
}

export default function CalorieSummary({ consumed, target }: Props) {
  const percentage = Math.min(consumed / target, 1);
  const remaining = Math.max(target - consumed, 0);
  const radius = 70;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);

  return (
    <View style={styles.container}>
      <View style={styles.circleContainer}>
        <Svg width={180} height={180}>
          <Circle
            cx={90} cy={90} r={radius}
            stroke="#E0E0E0" strokeWidth={strokeWidth} fill="none"
          />
          <Circle
            cx={90} cy={90} r={radius}
            stroke={consumed > target ? '#F44336' : '#4CAF50'}
            strokeWidth={strokeWidth} fill="none"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 90 90)"
          />
        </Svg>
        <View style={styles.circleText}>
          <Text variant="headlineMedium" style={styles.calorieNumber}>{Math.round(consumed)}</Text>
          <Text variant="bodySmall" style={styles.calorieLabel}>/ {target} kcal</Text>
        </View>
      </View>
      <Text variant="bodyMedium" style={styles.remaining}>
        {consumed > target ? `${Math.round(consumed - target)} kcal fazla` : `${Math.round(remaining)} kcal kaldı`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 16 },
  circleContainer: { position: 'relative', width: 180, height: 180, alignItems: 'center', justifyContent: 'center' },
  circleText: { position: 'absolute', alignItems: 'center' },
  calorieNumber: { fontWeight: 'bold', color: '#333' },
  calorieLabel: { color: '#999' },
  remaining: { marginTop: 8, color: '#666' },
});
