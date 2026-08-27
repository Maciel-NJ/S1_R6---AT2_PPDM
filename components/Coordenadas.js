import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Mostra a latitude e a longitude em cima da câmera ou da foto
export default function Coordenadas({ localizacao }) {
  if (!localizacao) {
    return null;
  }

  const latitude = localizacao.coords.latitude.toFixed(6);
  const longitude = localizacao.coords.longitude.toFixed(6);

  return (
    <View style={estilos.caixa} pointerEvents="none">
      <Text style={estilos.texto}>Latitude: {latitude}</Text>
      <Text style={estilos.texto}>Longitude: {longitude}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    padding: 10,
  },
  texto: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
