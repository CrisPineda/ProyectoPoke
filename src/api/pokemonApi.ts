import type{
  Pokemon,
  PokemonListResponse,
  RawPokemonResponse,
} from '../types/pokemon.types';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://pokeapi.co/api/v2';

// Caché en memoria para respuestas individuales
const pokemonCache = new Map<string, Pokemon>();

function mapRawToPokemon(raw: RawPokemonResponse): Pokemon {
  const image =
    raw.sprites.other?.['official-artwork']?.front_default ||
    raw.sprites.front_default ||
    '';

  return {
    id: raw.id,
    name: raw.name,
    image,
    types: raw.types.map((t) => t.type.name),
    height: raw.height / 10, // decímetros -> metros
    weight: raw.weight / 10, // hectogramos -> kg
    abilities: raw.abilities.map((a) => a.ability.name),
    stats: raw.stats.map((s) => ({
      name: s.stat.name,
      baseStat: s.base_stat,
    })),
  };
}

export async function getPokemonByNameOrId(
  identifier: string | number
): Promise<Pokemon> {
  const key = String(identifier).toLowerCase().trim();

  if (pokemonCache.has(key)) {
    return pokemonCache.get(key)!;
  }

  const response = await fetch(`${BASE_URL}/pokemon/${key}`);

  if (!response.ok) {
    throw new Error(`No se encontró el Pokémon "${identifier}"`);
  }

  const rawData: RawPokemonResponse = await response.json();
  const mapped = mapRawToPokemon(rawData);

  pokemonCache.set(mapped.name, mapped);
  pokemonCache.set(String(mapped.id), mapped);

  return mapped;
}

export interface PaginatedPokemonsResult {
  pokemons: Pokemon[];
  totalCount: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export async function getPokemonsPage(
  limit = 20,
  offset = 0
): Promise<PaginatedPokemonsResult> {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
  );

  if (!response.ok) {
    throw new Error('Error al obtener la lista de Pokémon');
  }

  const listData: PokemonListResponse = await response.json();

  // Resuelve en paralelo el detalle de cada Pokémon de la página actual
  const pokemons = await Promise.all(
    listData.results.map((item) => getPokemonByNameOrId(item.name))
  );

  return {

    pokemons,
    totalCount: listData.count,
    hasNext: Boolean(listData.next),
    hasPrevious: Boolean(listData.previous),
  };

}