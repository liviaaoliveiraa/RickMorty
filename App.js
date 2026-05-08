import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [nome, setNome] = useState('');
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(false);

  const traduzirStatus = (status) => {
    if (status === 'Alive') return 'Vivo';
    if (status === 'Dead') return 'Morto';
    return 'Desconhecido';
  };

  const buscar = async () => {
    if (!nome.trim()) {
      Alert.alert('Digite um nome para buscar.');
      return;
    }

    setCarregando(true);
    setPersonagens([]);

    try {
      const res = await fetch(`https://rickandmortyapi.com/api/character/?name=${nome}`);
      if (!res.ok) throw new Error('Nenhum personagem encontrado.');
      const data = await res.json();
      setPersonagens(data.results);
    } catch (error) {
      Alert.alert('Erro', error.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.titulo}>Rick & Morty</Text>
      <Text style={styles.subtitulo}>Buscador de Personagens</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do personagem..."
        placeholderTextColor="#888"
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity style={styles.botao} onPress={buscar}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {carregando && (
        <ActivityIndicator size="large" color="#39ff14" style={{ marginTop: 24 }} />
      )}

      <FlatList
        data={personagens}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.imagem} />
            <View style={styles.info}>
              <Text style={styles.nomePersonagem}>{item.name}</Text>
              <Text style={styles.detalhe}>Espécie: {item.species}</Text>
              <Text style={styles.detalhe}>Origem: {item.origin.name}</Text>
              <Text style={styles.detalhe}>Status: {traduzirStatus(item.status)}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a1a',
    paddingTop: 70,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#39ff14',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#7effa0',
    textAlign: 'center',
    marginBottom: 28,
  },
  input: {
    borderWidth: 1,
    borderColor: '#39ff14',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#fff',
    backgroundColor: '#111',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#39ff14',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  botaoTexto: {
    color: '#0a0a1a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderRadius: 12,
    marginBottom: 14,
    overflow: 'hidden',
  },
  imagem: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 4,
  },
  nomePersonagem: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#39ff14',
    marginBottom: 4,
  },
  detalhe: {
    fontSize: 13,
    color: '#ccc',
  },
});