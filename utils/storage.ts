import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  CART: "cart_v1",
};

export async function saveJSON(key: string, value: any) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : fallback;
}
