
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';

const CAPACITY = 4;

const COLORS = {
  red: '#FF5252',
  blue: '#2196F3',
  yellow: '#FFEB3B',
  green: '#4CAF50',
  pink: '#E91E63',
  orange: '#FF9800',
};

const COLOR_NAMES = Object.keys(COLORS);

// Create a new random puzzle
function createNewPuzzle() {

  const colorList = [
    'red', 'red', 'red', 'red',
    'blue', 'blue', 'blue', 'blue',
    'yellow', 'yellow', 'yellow', 'yellow',
  ];

  // Shuffle colors
  for (let i = colorList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [colorList[i], colorList[j]] =
      [colorList[j], colorList[i]];
  }

  return [
    colorList.slice(0, 4),
    colorList.slice(4, 8),
    colorList.slice(8, 12),
    [],
    [],
  ];
}

export default function GameScreen({ onBack }) {

  const [tubes, setTubes] = useState(createNewPuzzle);
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState(0);

  const isWon = tubes.every(
    tube =>
      tube.length === 0 ||
      (
        tube.length === CAPACITY &&
        tube.every(color => color === tube[0])
      )
  );

  // Pour all connected top layers of the same color
  function handleTubePress(index) {

    if (isWon) return;

    if (selected === null) {

      if (tubes[index].length > 0) {
        setSelected(index);
      }

      return;
    }

    if (selected === index) {
      setSelected(null);
      return;
    }

    const from = [...tubes[selected]];
    const to = [...tubes[index]];

    if (from.length === 0 || to.length >= CAPACITY) {
      setSelected(null);
      return;
    }

    const movingColor = from[from.length - 1];

    // Destination must be empty or have the same top color
    if (
      to.length > 0 &&
      to[to.length - 1] !== movingColor
    ) {
      setSelected(null);
      return;
    }

    // Count connected same-color layers at the top
    let count = 0;

    for (
      let i = from.length - 1;
      i >= 0 && from[i] === movingColor;
      i--
    ) {
      count++;
    }

    // Move as many matching layers as possible
    const amount = Math.min(
      count,
      CAPACITY - to.length
    );

    for (let i = 0; i < amount; i++) {
      to.push(from.pop());
    }

    const updated = tubes.map(tube => [...tube]);

    updated[selected] = from;
    updated[index] = to;

    setTubes(updated);
    setMoves(previous => previous + 1);
    setSelected(null);
  }

  // Generate a new random puzzle
  function restartGame() {

    setTubes(createNewPuzzle());
    setSelected(null);
    setMoves(0);

  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        💧 WATER SORT
      </Text>

      <View style={styles.header}>

        <Text style={styles.info}>
          MOVES: {moves}
        </Text>

      </View>

      <Text style={styles.instruction}>
        Sort all the same colors into separate bottles!
      </Text>

      {/* Bottles */}

      <View style={styles.gameArea}>

        {tubes.map((tube, index) => (

          <TouchableOpacity
            key={index}
            style={[
              styles.bottle,
              selected === index && styles.selectedBottle
            ]}
            onPress={() => handleTubePress(index)}
            activeOpacity={0.8}
          >

            {Array.from({ length: CAPACITY }).map((_, i) => {

              const color = tube[CAPACITY - 1 - i];

              return (

                <View
                  key={i}
                  style={[
                    styles.water,
                    {
                      backgroundColor: color
                        ? COLORS[color]
                        : 'transparent'
                    }
                  ]}
                />

              );

            })}

          </TouchableOpacity>

        ))}

      </View>

      {/* Winning message */}

      {isWon && (

        <View style={styles.winBox}>

          <Text style={styles.winText}>
            🎉 LEVEL COMPLETED!
          </Text>

          <Text style={styles.winSubText}>
            Great job! You sorted all colors!
          </Text>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={restartGame}
          >

            <Text style={styles.buttonText}>
              NEXT PUZZLE
            </Text>

          </TouchableOpacity>

        </View>

      )}

      {/* Restart and Hint */}

      <View style={styles.buttons}>

        <TouchableOpacity
          style={styles.button}
          onPress={restartGame}
        >

          <Text style={styles.buttonText}>
            ↻ NEW GAME
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setSelected(null)}
        >

          <Text style={styles.buttonText}>
            💡 HINT
          </Text>

        </TouchableOpacity>

      </View>

      {/* Home button */}

      <TouchableOpacity
        style={styles.homeButton}
        onPress={onBack}
      >

        <Text style={styles.buttonText}>
          🏠 HOME
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#561D78',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 25,
  },

  info: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: 'bold',
  },

  instruction: {
    color: 'white',
    fontSize: 15,
    marginBottom: 45,
    textAlign: 'center',
  },

  gameArea: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 22,
    width: '100%',
  },

  bottle: {
    width: 48,
    height: 145,
    borderWidth: 3,
    borderColor: 'white',
    borderTopWidth: 0,
    borderRadius: 10,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: '#ffffff22',
  },

  selectedBottle: {
    borderColor: '#FFD700',
    borderWidth: 4,
    transform: [{ translateY: -15 }],
  },

  water: {
    height: '25%',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#ffffff55',
  },

  buttons: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 45,
  },

  button: {
    backgroundColor: '#FFCA28',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 30,
  },

  buttonText: {
    color: '#561D78',
    fontSize: 15,
    fontWeight: 'bold',
  },

  winBox: {
    alignItems: 'center',
    marginTop: 20,
  },

  winText: {
    color: '#FFD700',
    fontSize: 22,
    fontWeight: 'bold',
  },

  winSubText: {
    color: 'white',
    marginTop: 8,
  },

  nextButton: {
    backgroundColor: '#FFCA28',
    padding: 13,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginTop: 15,
  },

  homeButton: {
    backgroundColor: '#9C6ADE',
    padding: 13,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginTop: 20,
  },

});
