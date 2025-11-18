import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "../styles/globalStyles";
import { loginApi } from "../api/animalsApi";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) return Alert.alert("Completa usuario y contraseña");
    try {
      setLoading(true);
      const res = await loginApi(username, password);
      setLoading(false);

      const token = res?.body?.token || res?.body?.data?.token || res?.body?.accessToken || res?.body?.tokenJwt;
      if (token) {
        await AsyncStorage.setItem("token", token);
        navigation.reset({ index: 0, routes: [{ name: "AnimalsList" }] });
      } else {
        Alert.alert("Error", res.body?.message || res.body?.msg || "Credenciales inválidas");
      }
    } catch (e) {
      setLoading(false);
      console.error("Login error", e);
      Alert.alert("Error", "No se pudo conectar al servidor");
    }
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Iniciar sesión</Text>

      <TextInput placeholder="Usuario" style={styles.input} value={username} onChangeText={setUsername} autoCapitalize="none" />
      <TextInput placeholder="Contraseña" style={styles.input} secureTextEntry value={password} onChangeText={setPassword} />

      <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin}>
        <Text style={styles.btnPrimaryText}>Ingresar</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>Usuario: admin  — Contraseña: admin123</Text>
    </View>
  );
}
