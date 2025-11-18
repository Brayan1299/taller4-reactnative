import React, { useState } from "react";
import { ScrollView, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import styles from "../styles/globalStyles";
import { updateAnimalApi } from "../api/animalsApi";

export default function EditAnimalScreen({ route, navigation }) {
  const initial = route.params?.animal || {};
  const [form, setForm] = useState(initial);

  const handleChange = (k, v) => setForm({ ...form, [k]: v });

  const handleUpdate = async () => {
    if (!form._id) return Alert.alert("Error", "Falta id");
    const payload = {
      nombre: form.nombre,
      raza: form.raza,
      descripcion: form.descripcion,
      urlImagen: form.urlImagen,
      peso: form.peso ? Number(form.peso) : undefined,
      altura: form.altura ? Number(form.altura) : undefined,
      edad: form.edad ? Number(form.edad) : undefined,
      habitat: form.habitat,
      especie: form.especie
    };
    const res = await updateAnimalApi(form._id, payload);
    if (res.status === 200) {
      Alert.alert("Éxito", "Animal actualizado");
      navigation.goBack();
    } else {
      Alert.alert("Error", res.body?.message || "No se pudo actualizar");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>Editar Animal</Text>
      {Object.keys(form).filter(k => k !== "_id").map((k) => (
        <TextInput key={k} placeholder={k} style={styles.input} value={String(form[k] ?? "")} onChangeText={(v) => handleChange(k, v)} />
      ))}
      <TouchableOpacity style={[styles.btnPrimary, { marginTop: 10 }]} onPress={handleUpdate}>
        <Text style={styles.btnPrimaryText}>Guardar cambios</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
