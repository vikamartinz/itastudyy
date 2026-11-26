
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp, cores } from './contexto';

export default function Disciplinas() {
  const router = useRouter();
  const { tema } = useApp();
  const c = cores[tema];

  const styles = criarEstilos(c);

  const materias = [
    { nome: 'Matemática', icone: 'calculator-outline' },
    { nome: 'Física', icone: 'planet-outline' },
    { nome: 'Química', icone: 'flask-outline' },
    { nome: 'Português', icone: 'book-outline' },
    { nome: 'Inglês', icone: 'language-outline' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Disciplinas</Text>
      <Text style={styles.descricao}>
        Escolha uma matéria para estudar.
      </Text>

      {materias.map((materia) => (
        <TouchableOpacity
          key={materia.nome}
          style={styles.card}
          onPress={() => router.push('/listas')}
        >
          <Ionicons
            name={materia.icone as any}
            size={25}
            color={c.azul}
          />
          <Text style={styles.nome}>{materia.nome}</Text>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={c.azul}
          />
        </TouchableOpacity>
      ))}

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.voltar}>Voltar ao painel</Text>
      </TouchableOpacity>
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
    titulo: {
      color: c.texto,
      fontSize: 27,
      fontWeight: 'bold',
    },
    descricao: {
      color: c.secundario,
      marginVertical: 18,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.card,
      padding: 18,
      borderRadius: 12,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: c.borda,
    },
    nome: {
      flex: 1,
      color: c.texto,
      fontSize: 16,
      marginLeft: 14,
    },
    voltar: {
      color: c.azul,
      marginTop: 20,
    },
  });
}
