import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function SplashScreen() {

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        🧪 💧 🧪
      </Text>

      <Text style={styles.title}>
        WATER SORT
      </Text>

      <Text style={styles.subtitle}>
        Puzzle Game
      </Text>

      <Text style={styles.description}>
        Sort the Colors, Solve the Puzzle!
      </Text>

      <Text style={styles.bottles}>
        🟥 🟨 🟦 🟩
      </Text>

      <Text style={styles.loading}>
        Loading...
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#561D78',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    fontSize: 65,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 22,
    color: '#FFD700',
    marginTop: 10,
    fontWeight: 'bold',
  },

  description: {
    color: 'white',
    fontSize: 15,
    marginTop: 15,
  },

  bottles: {
    fontSize: 35,
    marginTop: 30,
  },

  loading: {
    color: '#E8D5FF',
    fontSize: 14,
    marginTop: 40,
  },

});
