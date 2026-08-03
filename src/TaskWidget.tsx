import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type TaskWidgetProps = {
  taskCount?: number;
};

export default function TaskWidget({ taskCount = 0 }: TaskWidgetProps) {
  return (
    <View style={styles.container}>
      <View style={styles.titltleContainer}>
        <Text style={styles.title}>Task Statistics Mini App</Text>
        <Text style={styles.text}>Connected dynamically via Zephyr Cloud!</Text>
        <Text style={styles.taskCount}>
          {taskCount === 0 ? '0 tasks added' : `${taskCount} task(s) added`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginVertical: 10,
    backgroundColor: '#e0f7fa',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00bcd4',
  },
  titltleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#006064',
    marginBottom: 5,
  },
  taskCount: {
    fontSize: 14,
    color: '#004d40',
    fontWeight: 'bold',
  },
});
