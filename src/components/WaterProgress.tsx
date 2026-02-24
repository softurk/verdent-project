import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Circle } from 'react-native-svg';

interface Props {
  current: number;
  target: number;
}

export default function WaterProgress({ current, target }: Props) {
  const glasses = Math.floor(current / 200);
  const percentage = Math.min(current / target, 1);
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);

  return (
    <View style={styles.container}>
      <View style={styles.circleContainer}>
        <Svg width={150} height={150}>
          <Circle cx={75} cy={75} r={radius} stroke="#E3F2FD" strokeWidth={strokeWidth} fill="none" />
          <Circle
            cx={75} cy={75} r={radius}
            stroke="#2196F3" strokeWidth={strokeWidth} fill="none"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 75 75)"
          />
        </Svg>
        <View style={styles.circleText}>
          <Text variant="headlineSmall" style={styles.amount}>{current}</Text>
          <Text variant="bodySmall" style={styles.unit}>/ {target} ml</Text>
        </View>
      </View>
      <Text variant="bodyMedium" style={styles.glasses}>{glasses} bardak</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 16 },
  circleContainer: { position: 'relative', width: 150, height: 150, alignItems: 'center', justifyContent: 'center' },
  circleText: { position: 'absolute', alignItems: 'center' },
  amount: { fontWeight: 'bold', color: '#2196F3' },
  unit: { color: '#999' },
  glasses: { marginTop: 8, color: '#666' },
});
