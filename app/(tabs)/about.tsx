import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tentang Saya</Text>
      <Text style={styles.text}>
        Saya adalah mahasiswa Informatika yang memiliki minat besar di bidang
        teknologi, terutama pengembangan aplikasi mobile dan cloud computing.
        Saya suka belajar hal baru dan terus mengasah kemampuan pemrograman
        saya.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1976D2",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
  },
});
