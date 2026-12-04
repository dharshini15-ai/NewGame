import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

export default function HomeScreen({ onPlay }) {

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>
        💧
      </Text>

      <Text style={styles.title}>
        WATER SORT
      </Text>

      <Text style={styles.subtitle}>
        PUZZLE GAME
      </Text>

      <View style={styles.bottles}>
        <Text style={styles.bottle}>🧪</Text>
        <Text style={styles.bottle}>🧪</Text>
        <Text style={styles.bottle}>🧪</Text>
      </View>

      <Text style={styles.description}>
        Sort the colors and relax your mind!
      </Text>

      <TouchableOpacity
        style={styles.playButton}
        onPress={onPlay}
      >
        <Text style={styles.playText}>
          ▶ PLAY
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.levelButton}
        onPress={onPlay}
      >
        <Text style={styles.buttonText}>
          🏆 LEVELS
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.settingsButton}
      >
        <Text style={styles.buttonText}>
          ⚙ SETTINGS
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Let's Sort & Have Fun! 💜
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
    padding: 20,
  },

  logo: {
    fontSize: 75,
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 15,
    letterSpacing: 2,
  },

  subtitle: {
    fontSize: 18,
    color: '#FFD700',
    fontWeight: 'bold',
    marginTop: 8,
    letterSpacing: 4,
  },

  bottles: {
    flexDirection: 'row',
    marginTop: 40,
    marginBottom: 30,
    gap: 15,
  },

  bottle: {
    fontSize: 65,
  },

  description: {
    color: 'white',
    fontSize: 15,
    marginBottom: 35,
    textAlign: 'center',
  },

  playButton: {
    backgroundColor: '#FFCA28',
    width: 220,
    padding: 17,
    borderRadius: 35,
    alignItems: 'center',
    elevation: 8,
  },

  playText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#561D78',
  },

  levelButton: {
    backgroundColor: '#9C6ADE',
    width: 220,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },

  settingsButton: {
    backgroundColor: '#9C6ADE',
    width: 220,
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 15,
  },

  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },

  footer: {
    color: '#E8D5FF',
    fontSize: 14,
    marginTop: 40,
  },

});
