
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const perfis = [
  {
    id: 'medio',
    titulo: 'Ensino Médio',
    descricao: 'Estou cursando o Ensino Médio.',
    icone: 'school-outline',
  },
  {
    id: 'iniciante',
    titulo: 'Iniciante',
    descricao: 'Estou começando a estudar para o ITA.',
    icone: 'rocket-outline',
  },
  {
    id: 'intermediario',
    titulo: 'Intermediário',
    descricao: 'Já tenho uma base de preparação.',
    icone: 'trending-up-outline',
  },
  {
    id: 'avancado',
    titulo: 'Avançado',
    descricao: 'Já resolvo questões de nível elevado.',
    icone: 'trophy-outline',
  },
  {
    id: 'revisao',
    titulo: 'Revisão',
    descricao: 'Estou revisando conteúdos para a prova.',
    icone: 'refresh-outline',
  },
] as const;

export default function Index() {
  const router = useRouter();
  const [perfil, setPerfil] = useState('');

  function continuar() {
    if (!perfil) return;

    router.replace({
      pathname: '/inicio',
      params: { perfil },
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/ITA_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.nome}>ITA STUDY</Text>

        <Text style={styles.subtitulo}>
          SUA JORNADA COMEÇA AQUI
        </Text>

        <View style={styles.divisor} />

        <Text style={styles.titulo}>
          Prepare-se para novos desafios.
        </Text>

        <Text style={styles.descricao}>
          Organize seus estudos, pratique exercícios e
          acompanhe sua evolução na preparação para o ITA.
        </Text>

        <Text style={styles.pergunta}>
          QUAL É O SEU PERFIL DE ESTUDANTE?
        </Text>

        {perfis.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.perfilCard,
              perfil === item.id && styles.perfilSelecionado,
            ]}
            onPress={() => setPerfil(item.id)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={item.icone}
              size={25}
              color={perfil === item.id ? '#65C7FF' : '#A8C3DF'}
            />

            <View style={styles.perfilInfo}>
              <Text style={styles.perfilTitulo}>
                {item.titulo}
              </Text>
              <Text style={styles.perfilDescricao}>
                {item.descricao}
              </Text>
            </View>

            <Ionicons
              name={
                perfil === item.id
                  ? 'checkmark-circle'
                  : 'ellipse-outline'
              }
              size={22}
              color={perfil === item.id ? '#65D6A2' : '#8299B2'}
            />
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[
            styles.botao,
            !perfil && styles.botaoDesativado,
          ]}
          onPress={continuar}
          disabled={!perfil}
        >
          <Text style={styles.botaoTexto}>
            COMEÇAR MINHA PREPARAÇÃO
          </Text>
          <Ionicons
            name="arrow-forward"
            size={20}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <Text style={styles.rodape}>
          ITA STUDY · PLATAFORMA DE ESTUDOS
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1729',
  },
  conteudo: {
    padding: 22,
    paddingTop: 35,
    paddingBottom: 30,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  logo: {
    width: 115,
    height: 115,
  },
  nome: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3,
    marginTop: 10,
  },
  subtitulo: {
    color: '#65C7FF',
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 2,
    marginTop: 8,
  },
  divisor: {
    height: 1,
    backgroundColor: '#29425E',
    marginVertical: 28,
  },
  titulo: {
    fontSize: 25,
    color: '#FFFFFF',
    fontWeight: 'bold',
    lineHeight: 34,
  },
  descricao: {
    fontSize: 14,
    color: '#A8C3DF',
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 28,
  },
  pergunta: {
    color: '#65C7FF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 14,
  },
  perfilCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#122238',
    borderWidth: 1,
    borderColor: '#29425E',
    borderRadius: 12,
    padding: 15,
    marginBottom: 11,
  },
  perfilSelecionado: {
    borderColor: '#65C7FF',
    backgroundColor: '#17334D',
  },
  perfilInfo: {
    flex: 1,
    marginLeft: 12,
  },
  perfilTitulo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  perfilDescricao: {
    color: '#A8C3DF',
    fontSize: 11,
    marginTop: 5,
  },
  botao: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1676C5',
    padding: 16,
    borderRadius: 10,
    marginTop: 18,
    gap: 10,
  },
  botaoDesativado: {
    opacity: 0.4,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  rodape: {
    color: '#8299B2',
    fontSize: 9,
    textAlign: 'center',
    letterSpacing: 1,
    marginTop: 28,
  },
});
