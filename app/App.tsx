import { CartProvider, useCart } from "@/utils/CartContext";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

import CartScreen from "@/app/cart";
import HomeScreen from "@/app/index";
import ProductDetailScreen from "@/app/product-detail";
import ProductListScreen from "@/app/product-list";

const Stack = createStackNavigator();

function CartIcon({ navigation }: any) {
  const { cartItems } = useCart();
  const count = cartItems.reduce((s: number, i: any) => s + i.quantity, 0);

  return (
    <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          paddingRight: 12,
        }}
      >
        <Text style={{ fontSize: 16 }}>🛒</Text>
        <Text style={{ fontWeight: "600" }}>{count}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={({ navigation }) => ({
              title: "Home",
              headerRight: () => <CartIcon navigation={navigation} />,
            })}
          />
          <Stack.Screen
            name="ProductList"
            component={ProductListScreen}
            options={({ navigation }) => ({
              title: "Product List",
              headerRight: () => <CartIcon navigation={navigation} />,
            })}
          />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={({ navigation }) => ({
              title: "Product Detail",
              headerRight: () => <CartIcon navigation={navigation} />,
            })}
          />
          <Stack.Screen
            name="Cart"
            component={CartScreen}
            options={{ title: "Cart" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}
