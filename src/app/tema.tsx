
import React from 'react';
import { useApp, cores } from './contexto';

export function TemaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

export function useTema() {
  const { tema, alternarTema } = useApp();

  return {
    tema,
    cores: {
      ...cores[tema],
      textoSecundario: cores[tema].secundario,
      azulBotao: cores[tema].botao,
      erro: tema === 'escuro' ? '#FF7373' : '#D94040',
    },
    alternarTema,
  };
}
