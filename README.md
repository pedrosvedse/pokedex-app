# Pokédex App

Aplicativo mobile desenvolvido com React Native (Expo) para consumo da [PokeAPI](https://pokeapi.co/).

## Tecnologias

- Expo SDK 51
- React Native 0.74
- Axios
- React Navigation (Stack)

## Funcionalidades

- Listagem dos 151 Pokémons originais com sprite e número
- Busca por nome em tempo real
- Tela de detalhes com tipo(s), habilidades, altura, peso e artwork oficial
- Tratamento de loading e erro de conexão

## Instalação

```bash
cd mobile
npm install
npx expo start
```

## Estrutura

```
mobile/
├── screens/
│   ├── HomeScreen.js       # Lista com barra de busca
│   └── DetalhesScreen.js   # Detalhes do Pokémon
├── services/
│   └── api.js              # Instância Axios (baseURL PokeAPI)
├── App.js                  # Navegação Stack
├── package.json
└── README.md
```

## API Utilizada

Base URL: `https://pokeapi.co/api/v2/`

| Endpoint | Uso |
|---|---|
| `GET /pokemon?limit=151` | Lista inicial |
| `GET /pokemon/{id}` | Detalhes do Pokémon |