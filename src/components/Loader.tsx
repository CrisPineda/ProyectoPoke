export function Loader() {
  return (
    <div className="loader-container" role="status" aria-label="Cargando Pokémon">
      <div className="pokeball-spinner" />
      <p>Buscando datos en la Pokédex...</p>
    </div>
  );
}