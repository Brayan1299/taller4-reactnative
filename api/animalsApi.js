import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "https://animals-api-45hf.onrender.com/api";

async function parseResponse(response) {
  let body = null;
  try {
    body = await response.json();
  } catch (e) {
    body = null;
  }
  return { status: response.status, body };
}

export async function loginApi(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await parseResponse(res);

  if (data.status === 200 && data.body?.token) {
    await AsyncStorage.setItem("token", data.body.token);
  }

  return data;
}

export async function getAnimalsApi() {
  const token = await AsyncStorage.getItem("token");
  console.log("TOKEN ENVIADO A LA API:", token);

  const res = await fetch(`${BASE_URL}/animals`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
  });

  const data = await parseResponse(res);
  console.log("RESPUESTA GET ANIMALS:", data);

  if (data.status === 200 && Array.isArray(data.body?.data)) {
    return {
      status: 200,
      body: data.body.data,
    };
  }

  return data;
}

export async function createAnimalApi(animalData) {
  const token = await AsyncStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/animals`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify(animalData),
  });

  return parseResponse(res);
}

export async function editAnimalApi(id, animalData) {
  const token = await AsyncStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/animals/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify(animalData),
  });

  return parseResponse(res);
}

export async function deleteAnimalApi(id) {
  const token = await AsyncStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/animals/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: token,
    },
  });

  return parseResponse(res);
}
