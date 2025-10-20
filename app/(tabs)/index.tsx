import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Bagian kiri: teks */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Kembangkan keahlian{"\n"}yang mendorong kemajuan karier Anda
        </Text>

        <Text style={styles.subtitle}>
          Dapatkan panduan untuk mengembangkan{" "}
          <Text style={styles.bold}>keahlian penting</Text> yang Anda butuhkan
          untuk <Text style={styles.bold}>memajukan karier</Text>, dari satu-satunya
          platform pembelajaran yang didasari oleh data pasar karyawan
          berbakat terbesar di dunia.
        </Text>
      </View>

      {/* Bagian kanan: gambar */}
      <Image
        source={require("../../assets/images/profile.png")}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22,
    marginBottom: 25,
  },
  bold: {
    fontWeight: "bold",
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 12,
  },
});
