import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../styles/globalStyles";
import AnimalCard from "../components/AnimalCard";
import { getAnimalsApi, deleteAnimalApi } from "../api/animalsApi";

export default function AnimalsListScreen({ navigation }) {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
  
    const res = await getAnimalsApi();
    setLoading(false);
    if (res.status === 200 && Array.isArray(res.body)) {
      setAnimals(res.body);
    } else if (res.status === 401 || (res.body && res.body.message && res.body.message.toLowerCase().includes("token"))) {
      Alert.alert("Error", "Token inválido o no enviado. Vuelve a iniciar sesión.");
 
      await AsyncStorage.removeItem("token");
      navigation.reset({ index: 0, routes: [{ name: "Login" }] });
    } else {
     
      setAnimals(Array.isArray(res.body) ? res.body : []);
    }
  };

  useEffect(() => {
    const unsub = navigation.addListener("focus", load);
    load();
    return unsub;
  }, [navigation]);

  const handleDelete = (id) => {
    Alert.alert("Eliminar", "¿Deseas eliminar este animal?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Eliminar", style: "destructive", onPress: async () => {
          const res = await deleteAnimalApi(id);
          if (res.status === 200 || res.status === 204) {
            load();
          } else {
            Alert.alert("Error", "No se pudo eliminar");
          }
      } }
    ]);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.rowHeader}>
        <Text style={styles.title}>Animales</Text>
        <TouchableOpacity style={styles.btnPrimary} onPress={() => navigation.navigate("CreateAnimal")}>
          <Text style={styles.btnPrimaryText}>+ Agregar</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>Cargando...</Text>
      ) : animals.length === 0 ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>No hay animales aún</Text>
      ) : (
        <FlatList
          data={animals}
          keyExtractor={(i) => i._id}
          renderItem={({ item }) => (
            <AnimalCard item={item} onEdit={() => navigation.navigate("EditAnimal", { animal: item })} onDelete={() => handleDelete(item._id)} />
          )}
        />
      )}
    </View>
  );
}
