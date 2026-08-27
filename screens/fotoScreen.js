import React from 'react';
import { View, Image, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Coordenadas from '../components/Coordenadas';

export default function fotoScreen({ foto, localizacao, aoVoltar }) {
  return (
    <View style={estilos.container}>
      <ScrollView contentContainerStyle={estilos.scroll}>
        <View style={estilos.moldura}>
          <Image source={{ uri: foto.uri }} style={estilos.imagem} resizeMode="cover" />
          <Coordenadas localizacao={localizacao} />
        </View>

        <Text style={estilos.titulo}>Foto tirada</Text>
      </ScrollView>

      <TouchableOpacity style={estilos.botao} onPress={aoVoltar}>
        <Text style={estilos.textoBotao}>Tirar outra foto</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { padding: 16, paddingTop: 50 },
  moldura: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  imagem: { width: '100%', height: '100%' },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
  botao: {
    backgroundColor: '#2196F3',
    margin: 16,
    paddingVertical: 14,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
