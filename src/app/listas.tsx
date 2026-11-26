
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from './tema';
import { useApp } from './contexto';

type Materia =
  | 'Todas'
  | 'Matemática'
  | 'Física'
  | 'Química'
  | 'Português'
  | 'Inglês';

type Exercicio = {
  id: number;
  materia: Exclude<Materia, 'Todas'>;
  enunciado: string;
  alternativas: string[];
  resposta: number;
  explicacao: string;
};

const materias: Materia[] = [
  'Todas',
  'Matemática',
  'Física',
  'Química',
  'Português',
  'Inglês',
];

const exercicios: Exercicio[] = [
  {
    id: 1,
    materia: 'Matemática',
    enunciado: 'Se log₂(x) = 3, qual é o valor de x?',
    alternativas: ['4', '6', '8', '16'],
    resposta: 2,
    explicacao: 'Como log₂(x) = 3, temos x = 2³ = 8.',
  },
  {
    id: 2,
    materia: 'Física',
    enunciado:
      'Um corpo parte do repouso com aceleração constante de 2 m/s². Qual é sua velocidade após 5 segundos?',
    alternativas: ['5 m/s', '10 m/s', '15 m/s', '20 m/s'],
    resposta: 1,
    explicacao: 'Usando v = v₀ + at: v = 0 + 2 × 5 = 10 m/s.',
  },
  {
    id: 3,
    materia: 'Química',
    enunciado:
      'Qual é o número atômico de um átomo que possui 11 prótons?',
    alternativas: ['5', '10', '11', '22'],
    resposta: 2,
    explicacao:
      'O número atômico corresponde à quantidade de prótons do átomo.',
  },
  {
    id: 4,
    materia: 'Português',
    enunciado:
      'Na frase "Embora estivesse cansado, continuou estudando", a palavra "embora" expressa:',
    alternativas: ['Causa', 'Concessão', 'Conclusão', 'Finalidade'],
    resposta: 1,
    explicacao: '"Embora" introduz uma ideia de concessão.',
  },
  {
    id: 5,
    materia: 'Inglês',
    enunciado:
      'Choose the correct option: "She _____ English every day."',
    alternativas: ['study', 'studies', 'studying', 'studied'],
    resposta: 1,
    explicacao:
      'No simple present, usamos "studies" com he, she e it.',
  },
];

export default function ListasScreen() {
  const router = useRouter();
  const { cores } = useTema();
  const { responder: registrarResposta, resultados } = useApp();

  const [materiaSelecionada, setMateriaSelecionada] =
    useState<Materia>('Todas');

  const [selecoes, setSelecoes] = useState<Record<number, number>>({});

  const filtrados = exercicios.filter(
    item =>
      materiaSelecionada === 'Todas' ||
      item.materia === materiaSelecionada
  );

  function responder(item: Exercicio) {
    if (selecoes[item.id] === undefined) return;

    const correta = selecoes[item.id] === item.resposta;

    registrarResposta(String(item.id), correta);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <StatusBar
        barStyle={
          cores.fundo === '#0B1729'
            ? 'light-content'
            : 'dark-content'
        }
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.voltar}
          >
            <Ionicons name="arrow-back" size={24} color={cores.texto} />
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text style={[styles.titulo, { color: cores.texto }]}>
              Listas de exercícios
            </Text>

            <Text style={[styles.subtitulo, { color: cores.azul }]}>
              PREPARAÇÃO PARA O ITA
            </Text>
          </View>

          <Ionicons name="school-outline" size={28} color={cores.azul} />
        </View>

        <View
          style={[
            styles.resumo,
            {
              backgroundColor: cores.card,
              borderColor: cores.borda,
            },
          ]}
        >
          <Ionicons
            name="document-text-outline"
            size={25}
            color={cores.azul}
          />

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={[styles.resumoTitulo, { color: cores.texto }]}>
              Banco de questões
            </Text>

            <Text
              style={[
                styles.resumoTexto,
                { color: cores.textoSecundario },
              ]}
            >
              {filtrados.length} questões nesta seleção
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.secaoTitulo,
            { color: cores.textoSecundario },
          ]}
        >
          ESCOLHA UMA MATÉRIA
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtros}
        >
          {materias.map(materia => (
            <TouchableOpacity
              key={materia}
              onPress={() => setMateriaSelecionada(materia)}
              style={[
                styles.filtro,
                {
                  borderColor: cores.borda,
                  backgroundColor: cores.card,
                },
                materiaSelecionada === materia && {
                  backgroundColor: cores.azulBotao,
                  borderColor: cores.azul,
                },
              ]}
            >
              <Text
                style={[
                  styles.filtroTexto,
                  { color: cores.textoSecundario },
                  materiaSelecionada === materia && {
                    color: '#FFFFFF',
                    fontWeight: 'bold',
                  },
                ]}
              >
                {materia}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text
          style={[
            styles.secaoTitulo,
            { color: cores.textoSecundario },
          ]}
        >
          QUESTÕES
        </Text>

        {filtrados.map((item, indice) => {
          const resultadoQuestao = resultados[String(item.id)];

          const jaRespondida = resultadoQuestao !== undefined;
          const mostrandoResultado = jaRespondida;
          const acertou = resultadoQuestao?.correta ?? false;

          return (
            <View
              key={item.id}
              style={[
                styles.card,
                {
                  backgroundColor: cores.card,
                  borderColor: cores.borda,
                },
              ]}
            >
              <View style={styles.cardCabecalho}>
                <Text
                  style={[styles.numeroQuestao, { color: cores.azul }]}
                >
                  QUESTÃO {indice + 1}
                </Text>

                <Text
                  style={[
                    styles.materia,
                    { color: cores.textoSecundario },
                  ]}
                >
                  {item.materia.toUpperCase()}
                </Text>
              </View>

              <Text
                style={[styles.enunciado, { color: cores.texto }]}
              >
                {item.enunciado}
              </Text>

              {item.alternativas.map((alternativa, index) => {
                const selecionada = selecoes[item.id] === index;
                const correta = index === item.resposta;

                let fundo = cores.cardSecundario;
                let borda = cores.borda;

                if (selecionada) {
                  fundo = cores.azulBotao;
                  borda = cores.azul;
                }

                if (mostrandoResultado && correta) {
                  fundo = '#173C36';
                  borda = cores.verde;
                }

                if (
                  mostrandoResultado &&
                  selecionada &&
                  !correta
                ) {
                  fundo = '#492B32';
                  borda = cores.erro;
                }

                return (
                  <TouchableOpacity
                    key={index}
                    disabled={jaRespondida}
                    onPress={() =>
                      setSelecoes(estado => ({
                        ...estado,
                        [item.id]: index,
                      }))
                    }
                    style={[
                      styles.alternativa,
                      {
                        backgroundColor: fundo,
                        borderColor: borda,
                      },
                    ]}
                  >
                    <Text style={[styles.letra, { color: cores.azul }]}>
                      {String.fromCharCode(65 + index)}
                    </Text>

                    <Text
                      style={[
                        styles.alternativaTexto,
                        { color: cores.texto },
                      ]}
                    >
                      {alternativa}
                    </Text>

                    {mostrandoResultado && correta && (
                      <Ionicons
                        name="checkmark-circle"
                        size={20}
                        color={cores.verde}
                      />
                    )}

                    {mostrandoResultado &&
                      selecionada &&
                      !correta && (
                        <Ionicons
                          name="close-circle"
                          size={20}
                          color={cores.erro}
                        />
                      )}
                  </TouchableOpacity>
                );
              })}

              {mostrandoResultado && (
                <View
                  style={[
                    styles.explicacao,
                    { backgroundColor: cores.cardSecundario },
                  ]}
                >
                  <Text
                    style={[
                      styles.respostaTitulo,
                      {
                        color: acertou ? cores.verde : cores.erro,
                      },
                    ]}
                  >
                    {acertou
                      ? '+10 pontos! Resposta correta'
                      : 'Resposta incorreta'}
                  </Text>

                  <Text
                    style={[
                      styles.respostaTexto,
                      { color: cores.texto },
                    ]}
                  >
                    {item.explicacao}
                  </Text>
                </View>
              )}

              {!jaRespondida && (
                <TouchableOpacity
                  style={[
                    styles.botaoResposta,
                    { backgroundColor: cores.azulBotao },
                    selecoes[item.id] === undefined && {
                      opacity: 0.45,
                    },
                  ]}
                  disabled={selecoes[item.id] === undefined}
                  onPress={() => responder(item)}
                >
                  <Text style={styles.botaoRespostaTexto}>
                    CONFIRMAR RESPOSTA
                  </Text>
                </TouchableOpacity>
              )}

              {jaRespondida && (
                <Text
                  style={{
                    color: cores.textoSecundario,
                    marginTop: 10,
                  }}
                >
                  Questão já contabilizada.
                </Text>
              )}
            </View>
          );
        })}

        <Text
          style={[styles.rodape, { color: cores.textoSecundario }]}
        >
          ITA STUDY · PREPARAÇÃO ACADÊMICA
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  voltar: {
    padding: 8,
    marginRight: 8,
  },
  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 5,
  },
  resumo: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 26,
  },
  resumoTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  resumoTexto: {
    fontSize: 12,
    marginTop: 5,
  },
  secaoTitulo: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 12,
  },
  filtros: {
    marginBottom: 25,
    flexGrow: 0,
  },
  filtro: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderRadius: 20,
    marginRight: 8,
  },
  filtroTexto: {
    fontSize: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  cardCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 14,
  },
  numeroQuestao: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  materia: {
    fontSize: 10,
  },
  enunciado: {
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 16,
  },
  alternativa: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  letra: {
    fontWeight: 'bold',
    marginRight: 10,
  },
  alternativaTexto: {
    flex: 1,
    fontSize: 13,
  },
  explicacao: {
    borderRadius: 8,
    padding: 12,
    marginTop: 8,
  },
  respostaTitulo: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  respostaTexto: {
    fontSize: 13,
    lineHeight: 21,
  },
  botaoResposta: {
    alignItems: 'center',
    borderRadius: 8,
    padding: 13,
    marginTop: 14,
  },
  botaoRespostaTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  rodape: {
    fontSize: 10,
    letterSpacing: 1,
    textAlign: 'center',
    paddingVertical: 28,
  },
});
