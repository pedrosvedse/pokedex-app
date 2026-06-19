import { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TextInput, Image,
  TouchableOpacity, ActivityIndicator, StyleSheet, SafeAreaView,
} from 'react-native';
import api from '../services/api';

const LIMIT = 151;

export default function HomeScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [filtrados, setFiltrados] = useState([]);
  const [busca, setBusca] = useState('');
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    api.get(`pokemon?limit=${LIMIT}&offset=0`)
      .then(({ data }) => {
        const lista = data.results.map((p, i) => ({
          id: i + 1,
          name: p.name,
          sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${i + 1}.png`,
        }));
        setPokemons(lista);
        setFiltrados(lista);
      })
      .catch(() => setErro('Erro ao conectar com a PokeAPI.'))
      .finally(() => setLoading(false));
  }, []);

  const handleBusca = useCallback((texto) => {
    setBusca(texto);
    const lower = texto.toLowerCase();
    setFiltrados(pokemons.filter(p => p.name.includes(lower)));
  }, [pokemons]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalhes', { id: item.id, name: item.name })}
    >
      <Image source={{ uri: item.sprite }} style={styles.sprite} />
      <View style={styles.cardInfo}>
        <Text style={styles.numero}>#{String(item.id).padStart(3, '0')}</Text>
        <Text style={styles.nome}>{item.name.charAt(0).toUpperCase() + item.name.slice(1)}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#CC0000" />
      <Text style={styles.loadingText}>Carregando Pokédex...</Text>
    </View>
  );

  if (erro) return (
    <View style={styles.center}>
      <Text style={styles.erro}>{erro}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Buscar Pokémon..."
        placeholderTextColor="#999"
        value={busca}
        onChangeText={handleBusca}
      />
      <FlatList
        data={filtrados}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.lista}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        windowSize={10}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5' },
  loadingText: { marginTop: 10, color: '#CC0000', fontWeight: 'bold' },
  erro: { color: '#CC0000', fontSize: 16, fontWeight: 'bold' },
  input: {
    margin: 12,
    padding: 10,
    borderRadius: 25,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#CC0000',
    fontSize: 15,
    color: '#333',
  },
  lista: { paddingHorizontal: 8, paddingBottom: 16 },
  row: { justifyContent: 'space-between' },
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    padding: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  sprite: { width: 90, height: 90 },
  cardInfo: { alignItems: 'center', marginTop: 6 },
  numero: { fontSize: 12, color: '#999' },
  nome: { fontSize: 14, fontWeight: 'bold', color: '#333', marginTop: 2 },
});