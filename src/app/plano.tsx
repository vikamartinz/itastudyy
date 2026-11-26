
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useApp, cores } from './contexto';

export default function Plano() {
  const router = useRouter();
  const { tema } = useApp();
  const c = cores[tema];

  const styles = criarEstilos(c);

  const dias = [
    'Segunda-feira — Matemática',
    'Terça-feira — Física',
    'Quarta-feira — Química',
    'Quinta-feira — Matemática',
    'Sexta-feira — Física',
    'Sábado — Revisão geral',
    'Domingo — Descanso',
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Plano de estudos</Text>

        <TouchableOpacity
          style={styles.botaoInicio}
          onPress={() => router.replace('/inicio')}
        >
          <Ionicons name="home-outline" size={22} color={c.azul} />
        </TouchableOpacity>
      </View>

      <Text style={styles.descricao}>
        Sua organização semanal.
      </Text>

      {dias.map((dia, index) => (
        <View style={styles.card} key={index}>
          <Ionicons name="calendar-outline" size={22} color={c.azul} />
          <Text style={styles.texto}>{dia}</Text>
        </View>
      ))}
    </View>
  );
}

function criarEstilos(c: typeof cores.escuro) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: c.fundo,
      padding: 22,
      paddingTop: 55,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    titulo: {
      color: c.texto,
      fontSize: 27,
      fontWeight: 'bold',
    },
    botaoInicio: {
      backgroundColor: c.card,
      borderWidth: 1,
      borderColor: c.borda,
      padding: 11,
      borderRadius: 12,
    },
    descricao: {
      color: c.secundario,
      marginVertical: 18,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.card,
      padding: 17,
      borderRadius: 12,
      marginBottom: 11,
      borderWidth: 1,
      borderColor: c.borda,
    },
    texto: {
      color: c.texto,
      marginLeft: 12,
      fontSize: 13,
    },
  });
}
