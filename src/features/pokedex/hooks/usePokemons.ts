import { useState, useEffect, useCallback } from 'react';
import type{ Pokemon } from '../../../types/pokemon.types';
import {
  getPokemonsPage,
  getPokemonByNameOrId,
} from '../../../api/pokemonApi';

const PAGE_LIMIT = 20;

export function usePokemons() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const loadPage = useCallback(async (currentOffset: number) => {
    setLoading(true);
    setError(null);
    setIsSearching(false);

    try {
      const data = await getPokemonsPage(PAGE_LIMIT, currentOffset);
      setPokemons(data.pokemons);
      setHasNext(data.hasNext);
      setHasPrevious(data.hasPrevious);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error inesperado');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPage(offset);
  }, [offset, loadPage]);

  const searchPokemon = async (query: string) => {
    const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery) {
      loadPage(offset);
      return;
    }

    setLoading(true);
    setError(null);
    setIsSearching(true);

    try {
      const found = await getPokemonByNameOrId(cleanQuery);
      setPokemons([found]);
    } catch (err) {
      setPokemons([]);
      setError(
        err instanceof Error
          ? err.message
          : `No se encontró ningún Pokémon con "${query}"`
      );
    } finally {
      setLoading(false);
    }
  };

  const nextPage = () => {
    if (hasNext) setOffset((prev) => prev + PAGE_LIMIT);
  };

  const prevPage = () => {
    if (hasPrevious) setOffset((prev) => Math.max(0, prev - PAGE_LIMIT));
  };

  return {
    pokemons,
    loading,
    error,
    hasNext,
    hasPrevious,
    isSearching,
    nextPage,
    prevPage,
    searchPokemon,
    resetSearch: () => loadPage(offset),
  };
}