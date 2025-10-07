import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as Haptics from "expo-haptics";
import { Colors } from "@/constants/theme";

const CalculatorApp = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handlePress = async (value: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (value === "C") {
      setInput("");
      setResult(null);
      return;
    }

    if (value === "del") {
      setInput(input.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const formattedInput = input.replace(/x/g, "*");
        const evalResult = eval(formattedInput);
        setResult(evalResult.toString());
      } catch (error) {
        setResult("Error");
      }
      return;
    }

    if (value === "+/-") {
      if (input.startsWith("-")) {
        setInput(input.slice(1));
      } else {
        setInput("-" + input);
      }
      return;
    }

    setInput(input + value);
  };

  const buttons = [
    ["C", "+/-", "del", "÷"],
    ["7", "8", "9", "x"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <View style={styles.container}>
      {/* Display */}
      <View style={styles.displayContainer}>
        <Text style={styles.inputText}>{input || "0"}</Text>
        {result && <Text style={styles.resultText}>{result}</Text>}
      </View>

      {/* Buttons */}
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[
                  styles.button,
                  btn === "=" || btn === "+" || btn === "-" || btn === "x" || btn === "÷"
                    ? styles.orangeButton
                    : btn === "C" || btn === "+/-" || btn === "del"
                    ? styles.grayButton
                    : styles.darkButton,
                ]}
                onPress={() => handlePress(btn === "÷" ? "/" : btn)}
              >
                <Text
                  style={[
                    styles.buttonText,
                    btn === "=" || btn === "+" || btn === "-" || btn === "x" || btn === "÷"
                      ? { color: "white" }
                      : btn === "C" || btn === "+/-" || btn === "del"
                      ? { color: "black" }
                      : { color: "white" },
                  ]}
                >
                  {btn}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

export default CalculatorApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "flex-end",
    padding: 20,
  },
  displayContainer: {
    marginBottom: 40,
    alignItems: "flex-end",
  },
  inputText: {
    fontSize: 60,
    color: Colors.textPrimary,
  },
  resultText: {
    fontSize: 35,
    color: Colors.lightGray,
  },
  buttonsContainer: {
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  button: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 32,
    fontWeight: "500",
  },
  orangeButton: {
    backgroundColor: Colors.orange,
  },
  grayButton: {
    backgroundColor: Colors.lightGray,
  },
  darkButton: {
    backgroundColor: Colors.darkGray,
  },
});
