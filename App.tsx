import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Task16 = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task 16</Text>
      <Text>This is my first React Native task!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default Task16;