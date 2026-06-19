import { useState, useEffect } from 'react';
import {
  View, Text, Image, ScrollView,
  ActivityIndicator, StyleSheet, SafeAreaView,
} from 'react-native';
import api from '../services/api';

const TIPO_CORES = {
  fire: '#F08030', water: '#6890F0', grass: '#78C850', electric: '#F8D030',
  psychic: '#F85888', ice: '#98D8D8', dragon: '#7038F8', dark: '#705848',
  fairy: '#EE99AC', normal: '#A8A878', fighting: '#C03028', flying: '#A890F0',
  poison: '#A040A0', ground: '#E0C068', rock: '#B8A038', bug: '#A8B820',
  ghost: '#705898', steel: '#B8B8D0',
};

export default function DetalhesScreen({ route }) {
  const { id, name } = route.params;
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    api.get(`pokemon/${id}`)
      .then(({ data }) => setPokemon(data))
      .catch(() => setErro('Erro ao carregar detalhes.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#CC0000" />
      <Text style={styles.loadingText}>Carregando...</Text>
    </View>
  );

  if (erro) return (
    <View style={styles.center}>
      <Text style={styles.erro}>{erro}</Text>
    </View>
  );

  const tipoPrincipal = pokemon.types[0].type.name;
  const corFundo = TIPO_CORES[tipoPrincipal] || '#CC0000';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.header, { backgroundColor: corFundo }]}>
          <Text style={styles.numero}>#{String(id).padStart(3, '0')}</Text>
          <Text style={styles.nome}>
            {name.charAt(0).toUpperCase() + name.slice(1)}
          </Text>
          <Image
            source={{ uri: pokemon.sprites.other['official-artwork'].front_default }}
            style={styles.imagem}
          />
        </View>

        <View style={styles.body}>
          <View style={styles.tiposRow}>
            {pokemon.types.map(t => (
              <View
                key={t.type.name}
                style={[styles.tipoBadge, { backgroundColor: TIPO_CORES[t.type.name] || '#888' }]}
              >
                <Text style={styles.tipoTexto}>{t.type.name.toUpperCase()}</Text>
              </View>
            ))}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValor}>{pokemon.height / 10} m</Text>
              <Text style={styles.statLabel}>Altura</Text>
            </View>
            <View style={styles.separador} />
            <View style={styles.statBox}>
              <Text style={styles.statValor}>{pokemon.weight / 10} kg</Text>
              <Text style={styles.statLabel}>Peso</Text>
            </View>
          </View>

          <Text style={styles.secaoTitulo}>Habilidades</Text>
          <View style={styles.habilidadesRow}>
            {pokemon.abilities.map(a => (
              <View key={a.ability.name} style={styles.habilidadeBadge}>
                <Text style={styles.habilidadeTexto}>
                  {a.ability.name.replace('-', ' ')}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5' },
  loadingText: { marginTop: 10, color: '#CC0000', fontWeight: 'bold' },
  erro: { color: '#CC0000', fontSize: 16, fontWeight: 'bold' },
  scroll: { paddingBottom: 32 },
  header: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 0,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  numero: { fontSize: 16, color: 'rgba(255,255,255,0.8)', fontWeight: 'bold' },
  nome: { fontSize: 30, color: '#fff', fontWeight: 'bold', marginTop: 2 },
  imagem: { width: 200, height: 200, marginTop: 8 },
  body: { padding: 24 },
  tiposRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 20 },
  tipoBadge: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tipoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-around',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: 24,
  },
  statBox: { alignItems: 'center', flex: 1 },
  statValor: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  statLabel: { fontSize: 13, color: '#999', marginTop: 2 },
  separador: { width: 1, backgroundColor: '#eee' },
  secaoTitulo: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  habilidadesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  habilidadeBadge: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  habilidadeTexto: { color: '#333', fontWeight: '600', textTransform: 'capitalize' },
});