import { Alert, Platform, View } from "react-native";
import Button from "../../atoms/Button";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../../../auth/firebaseConfig";

interface LoginOptionsProps {
  email: string;
  senha: string;
  promptAsync: () => void;
  request: any;
}

export function LoginOptions(props: LoginOptionsProps) {
  const entrar = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        props.email.trim(),
        props.senha
      );
    } catch (e: any) {
      Alert.alert("Erro ao entrar", e.message);
    }
  };

  const criarConta = async () => {
    try {
      await createUserWithEmailAndPassword(
        auth,
        props.email.trim(),
        props.senha
      );
    } catch (e: any) {
      Alert.alert("Erro ao criar conta", e.message);
    }
  };

  const entrarComGoogle = () => {
    if (Platform.OS === "web") {
      signInWithPopup(auth, new GoogleAuthProvider()).catch((e) => {
        Alert.alert("Erro ao entrar com Google", e.message);
      });
    } else {
      props.promptAsync();
    }
  };

  return (
    <View>
      <Button title="Entrar" onPress={entrar} />

      <Button title="Criar conta" onPress={criarConta} />

      <Button
        title="Entrar com Google"
        disabled={Platform.OS !== "web" && !props.request}
        onPress={entrarComGoogle}
      />
    </View>
  );
}
