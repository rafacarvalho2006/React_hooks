import { Ionicons } from '@expo/vector-icons';
import { Link, Stack } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useCart } from '../context/CartContext';


export const produtos = [
  { id: '1', nome: 'Notebook', preco: 3000 },
  { id: '2', nome: 'Mouse', preco: 100 },
  { id: '3', nome: 'Teclado', preco: 200 },
];

const CORES = {
  fundo: '#1A141A',
  card: '#241B24',
  destaque: '#A63F73',
  texto: '#FDF7FD',
};

export default function Home() {
  const { totalCarrinho, items } = useCart(); 

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ 
        title: 'TECH STORE', 
        headerTintColor: CORES.texto, 
        headerStyle: { backgroundColor: CORES.fundo } 
      }} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.label}>TOTAL NO CARRINHO</Text>
          <Text style={styles.totalValue}>R$ {totalCarrinho.toLocaleString('pt-BR')}</Text>
        </View>
        <Text style={styles.itemCount}>{items.length} ITENS</Text>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link href={`/produto/${item.id}`} asChild>
            <TouchableOpacity style={styles.productCard}>
              <View style={styles.info}>
                <Text style={styles.name}>{item.nome}</Text>
                <Text style={styles.price}>R$ {item.preco}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={CORES.destaque} />
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CORES.fundo, padding: 20 },
  header: { marginBottom: 30, borderBottomWidth: 1, borderBottomColor: '#333', paddingBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  label: { color: CORES.destaque, fontSize: 10, fontWeight: 'bold' },
  totalValue: { color: CORES.texto, fontSize: 32, fontWeight: '300' },
  itemCount: { color: '#888', fontSize: 12 },
  productCard: { backgroundColor: CORES.card, padding: 20, borderRadius: 8, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  info: { flex: 1 },
  name: { color: CORES.texto, fontSize: 18, fontWeight: '500' },
  price: { color: '#aaa', marginTop: 4 }
});