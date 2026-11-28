import { useState } from 'react';
import type{ FormEvent } from 'react';

interface PokemonSearchProps {
  onSearch: (query: string) => void;
  onReset: () => void;
  isSearching: boolean;
}

export function PokemonSearch({
  onSearch,
  onReset,
  isSearching,
}: PokemonSearchProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onReset();
  };

  return (
    <form className="pokemon-search" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar por nombre o ID (ej. pikachu, 25)..."
        aria-label="Buscar Pokémon"
      />
      <button type="submit" className="btn-primary">
        Buscar
      </button>
      {isSearching && (
        <button type="button" className="btn-secondary" onClick={handleClear}>
          Ver todos
        </button>
      )}
    </form>
  );
}