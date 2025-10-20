import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProjectsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Project Saya</Text>
      <View style={styles.card}>
        <Text style={styles.projectTitle}>ParkiRaja App</Text>
        <Text style={styles.projectDesc}>
          Aplikasi mobile untuk pemesanan lokasi parkir online berbasis React
          Native dan Firebase.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.projectTitle}>Website Portfolio</Text>
        <Text style={styles.projectDesc}>
          Website pribadi yang menampilkan data diri, skill, dan project
          menggunakan HTML, CSS, dan JavaScript.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1976D2",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#E3F2FD",
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0D47A1",
  },
  projectDesc: {
    fontSize: 15,
    color: "#333",
    marginTop: 5,
  },
});
