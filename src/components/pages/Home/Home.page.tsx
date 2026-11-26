import {Text, View, ScrollView, StyleSheet} from "react-native";
import Button from "../../atoms/Button";
import { signOut } from "firebase/auth";
import { auth } from "../../../auth/firebaseConfig";
import { useEffect, useState } from "react";

interface HomeProps {
  userEmail: string;
}

export function Home(props: HomeProps) {
  const [dados, setDados] = useState<any[]>([]);
  const [ministras, setMinistras] = useState<any[]>([]);
  const [participacao, setParticipacao] = useState<any[]>([]);

  useEffect(() => {
    // mulheres no parlamento
    fetch(
      "https://api.worldbank.org/v2/country/BRA/indicator/SG.GEN.PARL.ZS?format=json"
    )
      .then((resposta) => resposta.json())
      .then((resposta) => {
        setDados(resposta[1] || []);
      });

    // mulheres em cargos ministeriais
    fetch(
      "https://api.worldbank.org/v2/country/BRA/indicator/SG.GEN.MNST.ZS?format=json"
    )
      .then((resposta) => resposta.json())
      .then((resposta) => {
        setMinistras(resposta[1] || []);
      });

    // taxa de participação feminina na força de trabalho
    fetch(
      "https://api.worldbank.org/v2/country/BRA/indicator/SL.TLF.CACT.FE.ZS?format=json"
    )
      .then((resposta) => resposta.json())
      .then((resposta) => {
        setParticipacao(resposta[1] || []);
      });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Página inicial</Text>

      <Text style={styles.usuario}>
        Logado como: {props.userEmail}
      </Text>

      <View style={styles.linhas}>
        {/* parlamento */}
        <View style={styles.coluna}>
          <Text style={styles.tituloSecao}>
            Mulheres no parlamento
          </Text>
          {dados
            .filter((item) => item.value !== null && Number(item.date) >= 2022)
            .map((item) => (
              <View key={item.date} style={styles.card}>
                <Text style={styles.ano}>{item.date}</Text>
                <Text style={styles.valor}>
                  {Number(item.value).toFixed(2)}%
                </Text>
              </View>
            ))}
          {dados.filter((item) => item.value !== null && Number(item.date) >= 2022).length === 0 && (
            <Text style={styles.ano}>Dado indisponível</Text>
          )}
        </View>

        {/* ministérios */}
        <View style={styles.coluna}>
          <Text style={styles.tituloSecao}>
            Mulheres nos ministérios
          </Text>
          {ministras
            .filter((item) => item.value !== null && Number(item.date) >= 2022)
            .map((item) => (
              <View key={item.date} style={styles.card}>
                <Text style={styles.ano}>{item.date}</Text>
                <Text style={styles.valor}>
                  {Number(item.value).toFixed(2)}%
                </Text>
              </View>
            ))}
          {ministras.filter((item) => item.value !== null && Number(item.date) >= 2022).length === 0 && (
            <Text style={styles.ano}>Dado indisponível</Text>
          )}
        </View>
      </View>

      {/* participação feminina na força de trabalho */}
      <Text style={styles.tituloSecao}>
        Participação feminina na força de trabalho
      </Text>
      <View style={styles.card}>
        {participacao
          .filter((item) => item.value !== null && Number(item.date) >= 2022)
          .map((item) => (
            <View key={item.date} style={{ alignItems: "center" }}>
              <Text style={styles.ano}>{item.date}</Text>
              <Text style={styles.valor}>
                {Number(item.value).toFixed(2)}%
              </Text>
            </View>
          ))}
        {participacao.filter((item) => item.value !== null && Number(item.date) >= 2022).length === 0 && (
          <Text style={styles.ano}>Dado indisponível</Text>
        )}
      </View>

      <Button
        title="Sair"
        onPress={() => signOut(auth)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  usuario: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  linhas: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  coluna: {
    width: "48%",
  },
  tituloSecao: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    marginBottom: 8,
    alignItems: "center",
  },
  ano: {
    fontSize: 14,
    color: "#555",
  },
  valor: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#bd3988",
    marginTop: 4,
  },
});
