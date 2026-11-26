
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp, cores } from './contexto';

export default function Inicio() {
  const router = useRouter();

  const { perfil } = useLocalSearchParams<{ perfil: string }>();

  const { tema, alternarTema, pontos } = useApp();

  const c = cores[tema];

  const nomes: Record<string, string> = {
    medio: 'Estudante do Ensino Médio',
    iniciante: 'Estudante iniciante',
    intermediario: 'Estudante intermediário',
    avancado: 'Estudante avançado',
    revisao: 'Em fase de revisão',
  };

  const atalhos = [
    {
      titulo: 'Disciplinas',
      descricao: 'Explore os conteúdos',
      icone: 'book-outline',
      rota: '/disciplinas',
    },
    {
      titulo: 'Exercícios',
      descricao: 'Pratique seus conhecimentos',
      icone: 'document-text-outline',
      rota: '/listas',
    },
    {
      titulo: 'Desempenho',
      descricao: 'Acompanhe seus resultados',
      icone: 'stats-chart-outline',
      rota: '/desempenho',
    },
    {
      titulo: 'Plano de estudos',
      descricao: 'Organize sua rotina',
      icone: 'calendar-outline',
      rota: '/plano',
    },
  ] as const;

  return (
    <View style={[styles.container, { backgroundColor: c.fundo }]}>
      <StatusBar
        barStyle={tema === 'escuro' ? 'light-content' : 'dark-content'}
        backgroundColor={c.fundo}
      />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* CABEÇALHO */}

        <View style={styles.header}>
          <View>
            <Text style={[styles.marca, { color: c.texto }]}>
              ITA STUDY
            </Text>

            <Text style={[styles.subtitulo, { color: c.azul }]}>
              PAINEL DO ESTUDANTE
            </Text>
          </View>

          <View style={styles.acoesHeader}>
            <TouchableOpacity
              onPress={alternarTema}
              style={[
                styles.botaoTema,
                {
                  backgroundColor: c.card,
                  borderColor: c.borda,
                },
              ]}
              activeOpacity={0.8}
            >
              <Ionicons
                name={tema === 'escuro' ? 'sunny-outline' : 'moon-outline'}
                size={23}
                color={c.azul}
              />
            </TouchableOpacity>

            <View style={styles.iconeEscola}>
              <Ionicons
                name="school-outline"
                size={30}
                color={c.azul}
              />
            </View>
          </View>
        </View>

        {/* BOAS-VINDAS */}

        <View
          style={[
            styles.boasVindas,
            {
              backgroundColor: tema === 'escuro' ? '#173B60' : '#DBEAFE',
              borderColor: c.borda,
            },
          ]}
        >
          <Text style={[styles.pequeno, { color: c.azul }]}>
            BEM-VINDO À SUA JORNADA
          </Text>

          <Text style={[styles.titulo, { color: c.texto }]}>
            Vamos estudar?
          </Text>

          <Text style={[styles.descricao, { color: c.secundario }]}>
            {nomes[perfil || 'iniciante'] || 'Estudante'}
          </Text>
        </View>

        {/* PONTUAÇÃO */}

        <TouchableOpacity
          style={[
            styles.pontuacao,
            {
              backgroundColor: c.card,
              borderColor: c.borda,
            },
          ]}
          onPress={() => router.push('/desempenho')}
          activeOpacity={0.8}
        >
          <View style={styles.iconePontos}>
            <Ionicons
              name="trophy-outline"
              size={29}
              color="#E9B949"
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.pontosLegenda, { color: c.secundario }]}>
              SUA PONTUAÇÃO
            </Text>

            <Text style={[styles.pontosNumero, { color: c.texto }]}>
              {pontos} pontos
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color={c.azul}
          />
        </TouchableOpacity>

        {/* CENTRAL DE ESTUDOS */}

        <Text style={[styles.secao, { color: c.secundario }]}>
          SUA CENTRAL DE ESTUDOS
        </Text>

        <View style={styles.grid}>
          {atalhos.map(item => (
            <TouchableOpacity
              key={item.titulo}
              style={[
                styles.card,
                {
                  backgroundColor: c.card,
                  borderColor: c.borda,
                },
              ]}
              onPress={() => router.push(item.rota)}
              activeOpacity={0.8}
            >
              <Ionicons
                name={item.icone}
                size={28}
                color={c.azul}
              />

              <Text style={[styles.cardTitulo, { color: c.texto }]}>
                {item.titulo}
              </Text>

              <Text style={[styles.cardDescricao, { color: c.secundario }]}>
                {item.descricao}
              </Text>

              <Ionicons
                name="arrow-forward-circle-outline"
                size={20}
                color={c.azul}
                style={{
                  alignSelf: 'flex-end',
                  marginTop: 12,
                }}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* DICA */}

        <View
          style={[
            styles.dica,
            {
              backgroundColor: c.card,
              borderColor: c.borda,
            },
          ]}
        >
          <Ionicons
            name="bulb-outline"
            size={25}
            color={c.azul}
          />

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={[styles.dicaTitulo, { color: c.texto }]}>
              Dica de preparação
            </Text>

            <Text style={[styles.dicaTexto, { color: c.secundario }]}>
              Mantenha uma rotina equilibrada e revise os conteúdos
              estudados regularmente.
            </Text>
          </View>
        </View>

        {/* ALTERAR PERFIL */}

        <TouchableOpacity
          style={styles.voltar}
          onPress={() => router.replace('/')}
        >
          <Text style={[styles.voltarTexto, { color: c.azul }]}>
            Alterar perfil de estudante
          </Text>
        </TouchableOpacity>

        <Text style={[styles.rodape, { color: c.secundario }]}>
          ITA STUDY · 2026
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 45,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  marca: {
    fontSize: 23,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  subtitulo: {
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 5,
  },

  acoesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  botaoTema: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 12,
  },

  iconeEscola: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  boasVindas: {
    borderRadius: 16,
    padding: 22,
    marginBottom: 18,
    borderWidth: 1,
  },

  pequeno: {
    fontSize: 10,
    letterSpacing: 1,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 12,
  },

  descricao: {
    fontSize: 13,
    marginTop: 8,
  },

  pontuacao: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 13,
    padding: 16,
    marginBottom: 30,
  },

  iconePontos: {
    marginRight: 14,
  },

  pontosLegenda: {
    fontSize: 11,
    letterSpacing: 1,
  },

  pontosNumero: {
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 4,
  },

  secao: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 15,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    borderWidth: 1,
    borderRadius: 13,
    padding: 15,
    marginBottom: 13,
  },

  cardTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 16,
  },

  cardDescricao: {
    fontSize: 11,
    marginTop: 6,
    lineHeight: 17,
  },

  dica: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 16,
    marginTop: 15,
    borderWidth: 1,
  },

  dicaTitulo: {
    fontWeight: 'bold',
    fontSize: 13,
  },

  dicaTexto: {
    fontSize: 12,
    lineHeight: 19,
    marginTop: 6,
  },

  voltar: {
    alignItems: 'center',
    padding: 16,
    marginTop: 12,
  },

  voltarTexto: {
    fontSize: 12,
  },

  rodape: {
    fontSize: 10,
    textAlign: 'center',
    paddingVertical: 15,
  },
});
