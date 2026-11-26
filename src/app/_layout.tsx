
import { Stack } from 'expo-router';
import { ContextoProvider, useApp, cores } from './contexto';

function Navegacao() {
  const { tema } = useApp();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: cores[tema].fundo,
        },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="inicio" />
      <Stack.Screen name="disciplinas" />
      <Stack.Screen name="listas" />
      <Stack.Screen name="exercicio" />
      <Stack.Screen name="desempenho" />
      <Stack.Screen name="plano" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <ContextoProvider>
      <Navegacao />
    </ContextoProvider>
  );
}
