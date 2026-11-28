import { useState, useEffect } from 'react';
import type{ Pokemon } from '../../../types/pokemon.types';
import { getPokemonByNameOrId } from '../../../api/pokemonApi';

export function usePokemonDetail(nameOrId: string | undefined) {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!nameOrId) return;

    let isMounted = true;
    setLoading(true);
    setError(null);

    getPokemonByNameOrId(nameOrId)
      .then((data) => {
        if (isMounted) setPokemon(data);
      })
      .catch((err) => {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : 'Error al cargar el Pokémon'
          );
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [nameOrId]);

  return { pokemon, loading, error };
}