import AsyncStorage from '@react-native-async-storage/async-storage';

export type DadosPontuacao = {
  pontos: number;
  respondidas: number;
  acertos: number;
  questoesConcluidas: number[];
};

const CHAVE = 'ita_study_pontuacao';

export async function obterPontuacao(): Promise<DadosPontuacao> {
  const dados = await AsyncStorage.getItem(CHAVE);

  if (!dados) {
    return {
      pontos: 0,
      respondidas: 0,
      acertos: 0,
      questoesConcluidas: [],
    };
  }

  return JSON.parse(dados);
}

export async function registrarResposta(
  id: number,
  correta: boolean
): Promise<DadosPontuacao> {
  const dados = await obterPontuacao();

  if (dados.questoesConcluidas.includes(id)) {
    return dados;
  }

  const atualizado: DadosPontuacao = {
    pontos: dados.pontos + (correta ? 10 : 0),
    respondidas: dados.respondidas + 1,
    acertos: dados.acertos + (correta ? 1 : 0),
    questoesConcluidas: [...dados.questoesConcluidas, id],
  };

  await AsyncStorage.setItem(CHAVE, JSON.stringify(atualizado));

  return atualizado;
}