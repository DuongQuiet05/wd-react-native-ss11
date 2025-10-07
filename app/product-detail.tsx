import { useRoute } from "@react-navigation/native";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import products from "../data/products.data";
import { styles } from "../styles/product_detail_screen.style";
import { useCart } from "../utils/CartContext";
import {
  getProductById,
  onAddPressed,
} from "../utils/product_detail_screen.logic";

export default function ProductDetailScreen() {
  const route = useRoute<any>();
  const { addToCart } = useCart();
  const id = Number(route.params?.id);
  const product = getProductById(products, id);

  if (!product) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text>Product not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.desc}>{product.description}</Text>
      </View>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => onAddPressed(addToCart, product)}
      >
        <Text style={styles.addBtnText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}
