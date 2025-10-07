import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Mini Shop!</Text>
      <Text style={styles.subtitle}>Find the best products here</Text>

      <Image
        source={{
          uri: "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=",
        }}
        style={styles.image}
      />

      <Button
        title="Browse All Products"
        onPress={() => navigation.navigate("ProductList" as never)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  subtitle: { color: "gray", marginBottom: 12 },
  image: { width: 300, height: 150, borderRadius: 10, marginBottom: 15 },
});
