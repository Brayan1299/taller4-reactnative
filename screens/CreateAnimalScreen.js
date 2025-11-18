import React, { useState } from "react";
import { ScrollView, TextInput, TouchableOpacity, Text, Alert } from "react-native";
import styles from "../styles/globalStyles";
import { createAnimalApi } from "../api/animalsApi";

export default function CreateAnimalScreen({ navigation }) {
  const [form, setForm] = useState({
    nombre: "",
    raza: "",
    descripcion: "",
    urlImagen: "",
    peso: "",
    altura: "",
    edad: "",
    habitat: "",
    especie: ""
  });

  const handleChange = (k, v) => setForm({ ...form, [k]: v });

  const handleSave = async () => {
    if (!form.nombre || !form.especie) return Alert.alert("Error", "Nombre y especie son obligatorios");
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
    const res = await createAnimalApi(payload);
    if (res.status === 201 || res.status === 200) {
      Alert.alert("Éxito", "Animal creado");
      navigation.goBack();
    } else {
      Alert.alert("Error", res.body?.message || "No se pudo crear");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>Crear Animal</Text>
      {Object.keys(form).map((k) => (
        <TextInput key={k} placeholder={k} style={styles.input} value={String(form[k])} onChangeText={(v) => handleChange(k, v)} />
      ))}
      <TouchableOpacity style={[styles.btnPrimary, { marginTop: 10 }]} onPress={handleSave}>
        <Text style={styles.btnPrimaryText}>Guardar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
