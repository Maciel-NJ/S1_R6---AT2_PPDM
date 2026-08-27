import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import TelaCamera from './screens/cameraScreen';
import TelaFoto from './screens/fotoScreen';

export default function App() {
  const [foto, setFoto] = useState(null);
  const [localizacao, setLocalizacao] = useState(null);

  function quandoTirarFoto(fotoTirada, localizacaoDaFoto) {
    setFoto(fotoTirada);
    setLocalizacao(localizacaoDaFoto);
  }

  function tirarOutraFoto() {
    setFoto(null);
    setLocalizacao(null);
  }

  return (
    <SafeAreaView style={estilos.container}>
      <StatusBar style="light" />
      {foto ? (
        <TelaFoto foto={foto} localizacao={localizacao} aoVoltar={tirarOutraFoto} />
      ) : (
        <TelaCamera aoTirarFoto={quandoTirarFoto} />
      )}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});
