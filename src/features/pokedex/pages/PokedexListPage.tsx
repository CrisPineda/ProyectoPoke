import { usePokemons } from '../hooks/usePokemons';
import { PokemonSearch } from '../components/PokemonSearch';
import { PokemonCard } from '../components/PokemonCard';
import { Loader } from '../../../components/Loader';

export function PokedexListPage() {
  const {
    pokemons,
    loading,
    error,
    hasNext,
    hasPrevious,
    isSearching,
    nextPage,
    prevPage,
    searchPokemon,
    resetSearch,
  } = usePokemons();

  return (
    <section className="pokedex-page">
      <div className="pokedex-header">
        <h1>Explora la Pokédex</h1>
        <PokemonSearch
          onSearch={searchPokemon}
          onReset={resetSearch}
          isSearching={isSearching}
        />
      </div>

      {loading && <Loader />}

      {!loading && error && (
        <div className="error-box">
          <p>{error}</p>
          <button type="button" className="btn-primary" onClick={resetSearch}>
            Volver al catálogo
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="pokemon-grid">
            {pokemons.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>

          {!isSearching && (
            <div className="pagination">
              <button
                type="button"
                className="btn-secondary"
                onClick={prevPage}
                disabled={!hasPrevious}
              >
                ← Anterior
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={nextPage}
                disabled={!hasNext}
              >
                Siguiente →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}