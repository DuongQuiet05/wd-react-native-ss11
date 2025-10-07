import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../utils/CartContext";

export default function CartScreen() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const total = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Cart</Text>

      <FlatList
        data={cartItems}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.name}</Text>
            <View style={styles.row}>
              <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
                <Text>-</Text>
              </TouchableOpacity>
              <Text>{item.quantity}</Text>
              <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
                <Text>+</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                <Text style={{ color: "red", marginLeft: 10 }}>X</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(i) => i.id.toString()}
      />

      <Text style={styles.total}>Total: ${total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  item: {
    backgroundColor: "#f8f8f8",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  total: { fontSize: 18, fontWeight: "700", marginTop: 12 },
});
