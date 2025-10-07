import { useNavigation } from "@react-navigation/native";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import ProductCard from "../components/ProductCard";
import products from "../data/products.data";
import { useCart } from "../utils/CartContext";

export default function ProductListScreen() {
  const navigation = useNavigation();
  const { addToCart } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Products</Text>

      <FlatList
        data={products}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate(
                "ProductDetail" as never,
                { id: item.id } as never
              )
            }
            onAddToCart={() => addToCart(item)}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
});
