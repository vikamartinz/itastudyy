
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Tema = 'escuro' | 'claro';

type Resultado = {
  correta: boolean;
  pontos: number;
};

type ContextoType = {
  tema: Tema;
  pontos: number;
  respondidas: number;
  acertos: number;
  resultados: Record<string, Resultado>;
  alternarTema: () => void;
  responder: (id: string, correta: boolean) => void;
};

const Contexto = createContext<ContextoType | null>(null);

export const cores = {
  escuro: {
    fundo: '#0B1729',
    card: '#122238',
    card2: '#172B43',
    borda: '#29425E',
    texto: '#FFFFFF',
    secundario: '#A8C3DF',
    azul: '#65C7FF',
    botao: '#1676C5',
    verde: '#65D6A2',
  },
  claro: {
    fundo: '#F1F5F9',
    card: '#FFFFFF',
    card2: '#E5EDF5',
    borda: '#CBD5E1',
    texto: '#172B45',
    secundario: '#60758D',
    azul: '#1676C5',
    botao: '#1676C5',
    verde: '#159568',
  },
};

export function ContextoProvider({ children }: { children: React.ReactNode }) {
  const [tema, setTema] = useState<Tema>('escuro');
  const [pontos, setPontos] = useState(0);
  const [resultados, setResultados] = useState<Record<string, Resultado>>({});

  useEffect(() => {
    async function carregar() {
      try {
        const temaSalvo = await AsyncStorage.getItem('tema');
        const pontosSalvos = await AsyncStorage.getItem('pontos');
        const resultadosSalvos = await AsyncStorage.getItem('resultados');

        if (temaSalvo) setTema(temaSalvo as Tema);
        if (pontosSalvos) setPontos(Number(pontosSalvos));

        if (resultadosSalvos) {
          setResultados(JSON.parse(resultadosSalvos));
        }
      } catch (erro) {
        console.log('Erro ao carregar dados:', erro);
      }
    }

    carregar();
  }, []);

  const alternarTema = () => {
    const novoTema = tema === 'escuro' ? 'claro' : 'escuro';
    setTema(novoTema);
    AsyncStorage.setItem('tema', novoTema);
  };

  const responder = (id: string, correta: boolean) => {
    if (resultados[id]) return;

    const resultado = {
      correta,
      pontos: correta ? 10 : 0,
    };

    const novosResultados = {
      ...resultados,
      [id]: resultado,
    };

    const novosPontos = pontos + resultado.pontos;

    setResultados(novosResultados);
    setPontos(novosPontos);

    AsyncStorage.setItem('resultados', JSON.stringify(novosResultados));
    AsyncStorage.setItem('pontos', String(novosPontos));
  };

  const respondidas = Object.keys(resultados).length;

  const acertos = Object.values(resultados).filter(
    resultado => resultado.correta
  ).length;

  return (
    <Contexto.Provider
      value={{
        tema,
        pontos,
        respondidas,
        acertos,
        resultados,
        alternarTema,
        responder,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useApp() {
  const contexto = useContext(Contexto);

  if (!contexto) {
    throw new Error('useApp deve ser usado dentro de ContextoProvider');
  }

  return contexto;
}
