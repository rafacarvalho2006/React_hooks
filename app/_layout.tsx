import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext';

export default function Layout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1A141A' },
          headerTintColor: '#FDF7FD',
          headerBackTitle: 'Voltar', 
          headerShadowVisible: false,
        }}
      >
       
        <Stack.Screen name="index" options={{ title: 'TECH STORE' }} />
        <Stack.Screen name="produto/[id]" options={{ title: 'DETALHE' }} />
      </Stack>
    </CartProvider>
  );
}