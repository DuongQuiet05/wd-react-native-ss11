import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width: "100%", height: 220 },
  content: { padding: 16 },
  name: { fontSize: 22, fontWeight: "700" },
  price: { color: "#1d4ed8", fontSize: 18, marginTop: 6 },
  sectionTitle: { fontWeight: "700", marginTop: 16, marginBottom: 6 },
  desc: { color: "#555" },
  addBtn: {
    backgroundColor: "#1d4ed8",
    paddingVertical: 14,
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  addBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
