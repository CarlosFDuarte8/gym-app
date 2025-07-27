// tela de treinos
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
const WorkoutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Workout Screen</Text>
      {/* Add your workout options here */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default WorkoutScreen;
