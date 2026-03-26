import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../../context/CartContext';
import { produtos } from '../index';

const CORES = {
  fundo: '#1A141A',
  card: '#241B24',
  texto: '#FDF7FD',
  destaque: '#A63F73',
  suave: '#E29EBC',
};

export default function DetalheProduto() {
  const { id } = useLocalSearchParams();
  const { addToCart, removeFromCart } = useCart();
  const router = useRouter();
  
  const produto = produtos.find((p) => p.id === id);

  const sugestoes = useMemo(() => {
    return produtos.filter(p => p.id !== id);
  }, [id]);

  if (!produto) return (
    <View style={styles.center}>
      <Text style={{color: '#fff'}}>PRODUTO NÃO ENCONTRADO</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: produto.nome.toUpperCase(),
          headerTintColor: CORES.texto,
          headerStyle: { backgroundColor: CORES.fundo },
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.replace('/')} style={{ paddingLeft: 10 }}>
              <Ionicons name="arrow-back" size={24} color={CORES.destaque} />
            </TouchableOpacity>
          ),
        }} 
      />

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.mainCard}>
          <View style={styles.headerInfo}>
            <Text style={styles.category}>ESPECIFICAÇÕES</Text>
            <Text style={styles.title}>{produto.nome}</Text>
            <Text style={styles.price}>R$ {produto.preco.toLocaleString('pt-BR')}</Text>
            <Text style={styles.description}>
              Item de alta performance selecionado para seu setup profissional.
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.btnAdd} onPress={() => addToCart(produto)}>
              <Text style={styles.btnText}>ADICIONAR AO CARRINHO</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.btnRem} onPress={() => removeFromCart(produto.id)}>
              <Text style={{ color: CORES.destaque, fontWeight: 'bold' }}>REMOVER</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.related}>
          <Text style={styles.relatedTitle}>VEJA TAMBÉM</Text>
          {sugestoes.map((item) => (
            <TouchableOpacity key={item.id} style={styles.miniCard} onPress={() => router.push(`/produto/${item.id}`)}>
              <Text style={styles.miniName}>{item.nome}</Text>
              <Text style={styles.miniPrice}>R$ {item.preco}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CORES.fundo },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  mainCard: { backgroundColor: CORES.card, margin: 20, padding: 25, borderRadius: 15 },
  headerInfo: { marginBottom: 25 },
  category: { color: CORES.destaque, fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  title: { color: CORES.texto, fontSize: 32, fontWeight: 'bold', marginVertical: 5 },
  price: { color: CORES.texto, fontSize: 24, fontWeight: '300' },
  description: { color: '#888', marginTop: 15, lineHeight: 20 },
  actions: { gap: 10 },
  btnAdd: { backgroundColor: CORES.destaque, height: 55, justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
  btnRem: { height: 55, justifyContent: 'center', alignItems: 'center', borderRadius: 8, borderWidth: 1, borderColor: CORES.destaque },
  btnText: { color: '#fff', fontWeight: 'bold', letterSpacing: 1 },
  related: { paddingHorizontal: 20 },
  relatedTitle: { color: '#666', fontSize: 12, fontWeight: 'bold', marginBottom: 15 },
  miniCard: { backgroundColor: CORES.card, padding: 20, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between' },
  miniName: { color: CORES.texto, fontWeight: '500' },
  miniPrice: { color: CORES.suave }
});