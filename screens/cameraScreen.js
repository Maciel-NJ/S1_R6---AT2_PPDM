import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import Coordenadas from '../components/Coordenadas';

export default function cameraScreen({ aoTirarFoto }) {
  const referenciaCamera = useRef(null);
  const [permissaoCamera, pedirPermissaoCamera] = useCameraPermissions();

  const [localizacao, setLocalizacao] = useState(null);
  const [mensagemErro, setMensagemErro] = useState('');
  const [carregandoLocalizacao, setCarregandoLocalizacao] = useState(true);
  const [tirandoFoto, setTirandoFoto] = useState(false);
  const [cameraPronta, setCameraPronta] = useState(false);
  const [tentativa, setTentativa] = useState(0); // usado só pra tentar de novo

  // Pega a localização quando a tela abre e fica de olho nela
  useEffect(() => {
    let assinaturaGps = null;

    async function comecarLocalizacao() {
      setMensagemErro('');
      setCarregandoLocalizacao(true);

      // Verifica se o GPS do celular está ligado
      const gpsLigado = await Location.hasServicesEnabledAsync();
      if (!gpsLigado) {
        setMensagemErro('O GPS está desligado. Ative a localização do celular.');
        setCarregandoLocalizacao(false);
        return;
      }

      // Pede a permissão de localização
      const resultado = await Location.requestForegroundPermissionsAsync();
      if (resultado.status !== 'granted') {
        setMensagemErro('Você precisa permitir o uso da localização.');
        setCarregandoLocalizacao(false);
        return;
      }

      const posicaoAtual = await Location.getCurrentPositionAsync({});
      setLocalizacao(posicaoAtual);
      setCarregandoLocalizacao(false);

      // Fica escutando a localização, mas sem exagerar (economiza bateria)
      assinaturaGps = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 5000, // no máximo a cada 5 segundos
          distanceInterval: 10, // ou depois de andar 10 metros
        },
        (novaPosicao) => {
          setLocalizacao(novaPosicao);
        }
      );
    }

    comecarLocalizacao();

    // Quando sai da tela, para de escutar o GPS (evita gastar memória à toa)
    return () => {
      if (assinaturaGps) {
        assinaturaGps.remove();
      }
    };
  }, [tentativa]);

  // Ainda não sabemos se o usuário já deu permissão pra câmera
  if (!permissaoCamera) {
    return (
      <View style={estilos.telaPreta}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  // Sem permissão da câmera, pede pro usuário permitir
  if (!permissaoCamera.granted) {
    return (
      <View style={estilos.telaPreta}>
        <Text style={estilos.textoBranco}>Precisamos usar a câmera do celular.</Text>
        <TouchableOpacity style={estilos.botao} onPress={pedirPermissaoCamera}>
          <Text style={estilos.textoBotao}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  async function tirarFoto() {
    if (!referenciaCamera.current || !cameraPronta || tirandoFoto) {
      return;
    }

    // Sem localização ainda, não deixa tirar a foto
    if (!localizacao) {
      return;
    }

    setTirandoFoto(true);
    const foto = await referenciaCamera.current.takePictureAsync({ quality: 0.7 });
    setTirandoFoto(false);

    aoTirarFoto(foto, localizacao);
  }

  return (
    <View style={estilos.container}>
      <CameraView
        ref={referenciaCamera}
        style={StyleSheet.absoluteFill}
        facing="back"
        onCameraReady={() => setCameraPronta(true)}
      />

      <Coordenadas localizacao={localizacao} />

      {carregandoLocalizacao && (
        <View style={estilos.aviso}>
          <ActivityIndicator size="small" color="#fff" />
          <Text style={estilos.textoAviso}>Pegando localização...</Text>
        </View>
      )}

      {mensagemErro !== '' && (
        <View style={estilos.avisoErro}>
          <Text style={estilos.textoAviso}>{mensagemErro}</Text>
          <TouchableOpacity onPress={() => setTentativa(tentativa + 1)}>
            <Text style={estilos.linkTentarDeNovo}>Tentar de novo</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={estilos.rodape}>
        <TouchableOpacity
          style={[estilos.botaoTirarFoto, !localizacao && estilos.botaoDesligado]}
          onPress={tirarFoto}
          disabled={!localizacao || tirandoFoto}
        >
          {tirandoFoto ? <ActivityIndicator color="#000" /> : <View style={estilos.bolinha} />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  telaPreta: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  textoBranco: {
    color: '#fff',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
  },
  botao: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  rodape: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  botaoTirarFoto: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  botaoDesligado: {
    opacity: 0.4,
  },
  bolinha: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
  },
  aviso: {
    position: 'absolute',
    top: 50,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 8,
    padding: 8,
  },
  avisoErro: {
    position: 'absolute',
    top: 50,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(200,0,0,0.75)',
    borderRadius: 8,
    padding: 10,
  },
  textoAviso: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 13,
  },
  linkTentarDeNovo: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 6,
    textDecorationLine: 'underline',
  },
});
