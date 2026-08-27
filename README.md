# Atividade - Câmera + Localização (Expo)

App que:

1. Pega a localização atual do usuário (expo-location).
2. Deixa o usuário tirar uma foto do local (expo-camera).
3. Mostra a latitude e a longitude em cima da foto.

## Pastas

```
App.js                      -> troca entre a tela da câmera e a tela da foto
telas/
  TelaCamera.js              -> abre a câmera, pega a localização e tira a foto
  TelaFoto.js                -> mostra a foto tirada com as coordenadas
componentes/
  Coordenadas.js              -> mostra latitude/longitude na tela
```

## Coisas que a atividade pedia

- Pede permissão da câmera e da localização toda vez que o app abre (não fica supondo que já tem permissão).
- Se o GPS estiver desligado, mostra um aviso na tela.
- Quando sai da tela da câmera, para de escutar o GPS (pra não ficar gastando memória à toa).
- A localização não fica atualizando toda hora: só a cada 5 segundos ou depois de andar 10 metros, pra economizar bateria.

## Como rodar

```
npm install
npx expo start
```

Abre no Expo Go do celular ou num emulador.
