import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function SkillsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Keahlian Saya</Text>
      <Text style={styles.item}>• React Native</Text>
      <Text style={styles.item}>• JavaScript & TypeScript</Text>
      <Text style={styles.item}>• Firebase Authentication</Text>
      <Text style={styles.item}>• Cloud Computing (AWS, Docker)</Text>
      <Text style={styles.item}>• UI/UX Design Dasar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E3F2FD",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1976D2",
    marginBottom: 15,
  },
  item: {
    fontSize: 16,
    color: "#333",
    marginVertical: 5,
  },
});
