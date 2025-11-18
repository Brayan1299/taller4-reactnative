import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import styles from "../styles/globalStyles";

export default function AnimalCard({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      {item.urlImagen ? <Image source={{ uri: item.urlImagen }} style={styles.image} /> : null}
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.nombre} {item.raza ? `- ${item.raza}` : ""}</Text>
        <Text style={styles.cardText}>{item.descripcion}</Text>
        <Text style={{ color: "#475569", marginTop: 6, fontSize: 12 }}>Especie: {item.especie || "-"}</Text>

        <View style={{ flexDirection: "row", marginTop: 8 }}>
          <TouchableOpacity style={{ flex: 1, backgroundColor: "#10b981", padding: 8, borderRadius: 6, marginRight: 6, alignItems: "center" }} onPress={onEdit}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={{ flex: 1, backgroundColor: "#ef4444", padding: 8, borderRadius: 6, alignItems: "center" }} onPress={onDelete}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
