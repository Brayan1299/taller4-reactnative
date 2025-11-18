import { StyleSheet } from "react-native";

export default StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f8fb", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12, color: "#0f172a" },
  input: { backgroundColor: "#fff", padding: 10, borderRadius: 8, borderWidth: 1, borderColor: "#e6e9ef", marginBottom: 10 },
  btnPrimary: { backgroundColor: "#0ea5e9", paddingVertical: 12, borderRadius: 8, alignItems: "center" },
  btnPrimaryText: { color: "#fff", fontWeight: "700" },
  hint: { color: "#6b7280", textAlign: "center", marginTop: 8 },
  card: { backgroundColor: "#fff", borderRadius: 10, padding: 10, marginBottom: 12, flexDirection: "row", elevation: 2 },
  image: { width: 90, height: 90, borderRadius: 8, marginRight: 10 },
  cardTitle: { fontSize: 18, fontWeight: "700" },
  cardText: { color: "#475569", marginTop: 6 },
  rowHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
});
