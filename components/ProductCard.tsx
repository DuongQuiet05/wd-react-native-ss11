import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function ProductCard({ product, onPress, onAddToCart }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <TouchableOpacity style={styles.btn} onPress={onAddToCart}>
        <Text style={styles.btnText}>Thêm vào giỏ</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: { width: "100%", height: 100, borderRadius: 6 },
  name: { fontWeight: "600", marginTop: 8 },
  price: { color: "blue", marginBottom: 8 },
  btn: { backgroundColor: "#007bff", padding: 8, borderRadius: 5 },
  btnText: { color: "#fff", textAlign: "center" },
});
