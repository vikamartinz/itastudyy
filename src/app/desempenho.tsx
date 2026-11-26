
import { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import { useTema } from './tema';
import { obterPontuacao } from './pontuacao';

export default function Desempenho() {
  const router = useRouter();
  const { cores } = useTema();

  const [pontos, setPontos] = useState(0);
  const [respondidas, setRespondidas] = useState(0);
  const [acertos, setAcertos] = useState(0);

  useFocusEffect(
    useCallback(() => {
      obterPontuacao().then((dados) => {
        setPontos(dados.pontos);
        setRespondidas(dados.respondidas);
        setAcertos(dados.acertos);
      });
    }, [])
  );

  const porcentagem =
    respondidas > 0
      ? Math.round((acertos / respondidas) * 100)
      : 0;

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <View style={styles.header}>
        <Text style={[styles.titulo, { color: cores.texto }]}>
          Meu desempenho
        </Text>

        <TouchableOpacity
          style={[styles.botaoInicio, { backgroundColor: cores.card, borderColor: cores.borda }]}
          onPress={() => router.replace('/inicio')}
        >
          <Ionicons name="home-outline" size={22} color={cores.azul} />
        </TouchableOpacity>
      </View>

      <Text style={[styles.descricao, { color: cores.textoSecundario }]}>
        Acompanhe sua evolução nos estudos.
      </Text>

      <View style={[styles.card, { backgroundColor: cores.card, borderColor: cores.borda }]}>
        <Ionicons name="trophy-outline" size={32} color="#E8B94D" />
        <Text style={[styles.numero, { color: cores.texto }]}>
          {pontos}
        </Text>
        <Text style={[styles.texto, { color: cores.textoSecundario }]}>
          Pontos acumulados
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: cores.card, borderColor: cores.borda }]}>
        <Ionicons name="document-text-outline" size={30} color={cores.azul} />
        <Text style={[styles.numero, { color: cores.texto }]}>
          {respondidas}
        </Text>
        <Text style={[styles.texto, { color: cores.textoSecundario }]}>
          Questões respondidas
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: cores.card, borderColor: cores.borda }]}>
        <Ionicons name="checkmark-circle-outline" size={30} color={cores.verde} />
        <Text style={[styles.numero, { color: cores.texto }]}>
          {acertos}
        </Text>
        <Text style={[styles.texto, { color: cores.textoSecundario }]}>
          Acertos
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: cores.card, borderColor: cores.borda }]}>
        <Ionicons name="stats-chart-outline" size={30} color={cores.azul} />
        <Text style={[styles.numero, { color: cores.texto }]}>
          {porcentagem}%
        </Text>
        <Text style={[styles.texto, { color: cores.textoSecundario }]}>
          Taxa de acertos
        </Text>
      </View>

      <View style={[styles.progresso, { backgroundColor: cores.cardSecundario }]}>
        <View
          style={[
            styles.progressoInterno,
            {
              width: `${porcentagem}%`,
              backgroundColor: cores.verde,
            },
          ]}
        />
      </View>

      <Text style={[styles.aviso, { color: cores.textoSecundario }]}>
        Continue estudando e resolvendo questões para aumentar sua pontuação.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    paddingTop: 55,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
  },
  botaoInicio: {
    borderWidth: 1,
    padding: 11,
    borderRadius: 12,
  },
  descricao: {
    marginVertical: 15,
  },
  card: {
    padding: 22,
    borderRadius: 14,
    marginBottom: 15,
    alignItems: 'center',
    borderWidth: 1,
  },
  numero: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 10,
  },
  texto: {
    marginTop: 5,
  },
  progresso: {
    height: 12,
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 8,
  },
  progressoInterno: {
    height: 12,
    borderRadius: 10,
  },
  aviso: {
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 22,
  },
});
