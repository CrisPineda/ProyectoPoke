# Pokédex TS — React + TypeScript + PokéAPI

Aplicación web interactiva tipo Pokédex desarrollada con **React**, **TypeScript** y **Vite**, que consume la API pública de [PokéAPI](https://pokeapi.co/) para explorar, buscar y visualizar estadísticas detalladas de cada Pokémon.

## Características

- **Catálogo paginado:** Exploración fluida por páginas de 20 Pokémon con navegación anterior/siguiente.
- **Búsqueda instantánea:** Consulta directa por nombre exacto o número de Pokédex (ej. `pikachu` o `25`).
- **Vista de detalle:** Ficha completa con imagen oficial (*official-artwork*), tipos con colores dinámicos, altura, peso, habilidades y barras de estadísticas base.
- **Caché en memoria:** Almacena las respuestas individuales en un `Map` para evitar peticiones HTTP duplicadas al navegar entre vistas.
- **Tipado estricto:** Modelado completo de las respuestas de PokéAPI mediante interfaces y tipos literales de TypeScript.

## Stack Tecnológico

- **React 18+**
- **TypeScript**
- **Vite**
- **React Router DOM**
- **CSS3** (Variables CSS y Grid/Flexbox responsivo)
- **PokéAPI v2**

## Arquitectura del Proyecto

El proyecto sigue una estructura modular basada en funcionalidades (*Feature-based*):

```text
pokedex-react-ts/
├── public/                          # Archivos estáticos
├── src/
│   ├── api/                         # Cliente HTTP y normalización de datos de PokéAPI
│   │   └── pokemonApi.ts
│   ├── components/                  # Componentes UI reutilizables
│   │   ├── Loader.tsx
│   │   ├── Navbar.tsx
│   │   └── TypeBadge.tsx
│   ├── features/                    # Módulo principal de la Pokédex
│   │   └── pokedex/
│   │       ├── components/          # Piezas visuales de la Pokédex
│   │       │   ├── PokemonCard.tsx
│   │       │   ├── PokemonSearch.tsx
│   │       │   └── PokemonStats.tsx
│   │       ├── hooks/               # Custom Hooks para manejo de estado y peticiones
│   │       │   ├── usePokemonDetail.ts
│   │       │   └── usePokemons.ts
│   │       └── pages/               # Vistas conectadas al enrutador
│   │           ├── PokedexListPage.tsx
│   │           └── PokemonDetailPage.tsx
│   ├── routes/                      # Configuración de rutas
│   │   └── AppRouter.tsx
│   ├── types/                       # Interfaces y tipos de TypeScript
│   │   └── pokemon.types.ts
│   ├── utils/                       # Funciones auxiliares y mapas de colores
│   │   ├── formatters.ts
│   │   └── typeColors.ts
│   ├── App.tsx                      # Componente raíz
│   ├── index.css                    # Estilos globales
│   └── main.tsx                     # Punto de entrada de la aplicación
├── .env                             # Variables de entorno
├── index.html
├── package.json
└── tsconfig.json