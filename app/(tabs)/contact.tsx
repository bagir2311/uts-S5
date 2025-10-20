import React from "react";
import { View, Text, StyleSheet, Linking, TouchableOpacity } from "react-native";

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hubungi Saya</Text>

      <TouchableOpacity onPress={() => Linking.openURL("mailto:bagir@example.com")}>
        <Text style={styles.link}>📧 bagir@example.com</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => Linking.openURL("https://github.com/BagirFiz")}>
        <Text style={styles.link}>💻 GitHub: github.com/BagirFiz</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => Linking.openURL("https://linkedin.com/in/bagirfiz")}>
        <Text style={styles.link}>🔗 LinkedIn: linkedin.com/in/bagirfiz</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E3F2FD",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1976D2",
    marginBottom: 15,
  },
  link: {
    fontSize: 16,
    color: "#0D47A1",
    marginVertical: 8,
  },
});
