import {
  Alert,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";

import LoginOptions from "../../molecules/LoginOptions";
import UserLoginInput from "../../molecules/UserLoginInput";
import { useEffect, useState } from "react";

import * as Google from "expo-auth-session/providers/google";
import {
  GoogleAuthProvider,
  signInWithCredential,
} from "firebase/auth";

import { auth } from "../../../auth/firebaseConfig";

export function LoginPage() {
  const webClientId =
    process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || "sem-client-id";

  const androidClientId =
    process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || "sem-client-id";

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [tipoFormulario, setTipoFormulario] = useState<
    "entrar" | "criar" | null
  >(null);

  const [request, response, promptAsync] =
    Google.useIdTokenAuthRequest({
      webClientId,
      androidClientId,
      iosClientId: webClientId,
    });

  useEffect(() => {
    if (response?.type === "success") {
      const credential = GoogleAuthProvider.credential(
        response.params.id_token
      );

      signInWithCredential(auth, credential).catch((e) =>
        Alert.alert("Erro ao entrar com Google", e.message)
      );
    } else if (response?.type === "error") {
      Alert.alert(
        "Erro ao entrar com Google",
        response.error?.message ?? "Erro desconhecido"
      );
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {tipoFormulario === null ? (
          <>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setTipoFormulario("entrar")}
            >
              <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => setTipoFormulario("criar")}
            >
              <Text style={styles.buttonText}>Criar conta</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.googleButton}
              disabled={!request}
              onPress={() => promptAsync()}
            >
              <Text style={styles.googleText}>
                Entrar com Google
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.title}>
              {tipoFormulario === "entrar"
                ? "Entrar"
                : "Criar conta"}
            </Text>

            <UserLoginInput
              email={email}
              senha={senha}
              setEmail={setEmail}
              setSenha={setSenha}
            />

            <LoginOptions
              email={email}
              senha={senha}
              request={request}
              promptAsync={promptAsync}
            />

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setTipoFormulario(null)}
            >
              <Text style={styles.backText}>Voltar</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    minHeight: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f2f4f7",
  },

  card: {
    width: "90%",
    maxWidth: 400,
    alignItems: "center",
    padding: 24,
    borderRadius: 16,
    backgroundColor: "#fff",
    elevation: 4,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  button: {
    width: 260,
    alignItems: "center",
    marginBottom: 12,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#eb259f",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  googleButton: {
    width: 260,
    alignItems: "center",
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#999",
  },

  googleText: {
    color: "#333",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  title: {
    marginBottom: 20,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  backButton: {
    alignItems: "center",
    marginTop: 20,
  },

  backText: {
    color: "#2563eb",
    textAlign: "center",
  },
});
