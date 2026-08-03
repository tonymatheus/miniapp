/**
 * MiniApp — TaskWidget Remote
 * This app acts as a Module Federation Remote.
 * Its main entry point is just a wrapper; the real value
 * is the TaskWidget exposed via metro.config.js.
 */

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
} from 'react-native';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={[styles.container, isDarkMode && styles.dark]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Text style={styles.text}>MiniApp — Module Federation Remote</Text>
      <Text style={styles.sub}>
        TaskWidget is exposed via: miniapp/TaskWidget
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0f7fa',
  },
  dark: {
    backgroundColor: '#004d40',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#006064',
    marginBottom: 8,
    textAlign: 'center',
  },
  sub: {
    fontSize: 14,
    color: '#00838f',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default App;
