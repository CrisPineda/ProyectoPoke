import { useParams, Link } from 'react-router-dom';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import { PokemonStats } from '../components/PokemonStats';
import { TypeBadge } from '../../../components/TypeBadge';
import { Loader } from '../../../components/Loader';
import { formatPokemonId, capitalize } from '../../../utils/formatters';
import { TYPE_COLORS } from '../../../utils/typeColors';

export function PokemonDetailPage() {
  const { name } = useParams<{ name: string }>();
  const { pokemon, loading, error } = usePokemonDetail(name);

  if (loading) return <Loader />;

  if (error || !pokemon) {
    return (
      <div className="error-box">
        <p>{error || 'Pokémon no encontrado'}</p>
        <Link to="/" className="btn-primary">
          Volver a la Pokédex
        </Link>
      </div>
    );
  }

  const accentColor = TYPE_COLORS[pokemon.types[0]];

  return (
    <section className="detail-page">
      <Link to="/" className="back-link">
        ← Volver al listado
      </Link>

      <article
        className="detail-card"
        style={{ borderTop: `6px solid ${accentColor}` }}
      >
        <div className="detail-top">
          <div className="detail-image-box">
            <img src={pokemon.image} alt={pokemon.name} />
          </div>

          <div className="detail-info">
            <span className="detail-id">{formatPokemonId(pokemon.id)}</span>
            <h1>{capitalize(pokemon.name)}</h1>

            <div className="detail-types">
              {pokemon.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </div>

            <div className="detail-metrics">
              <div>
                <span>Altura</span>
                <strong>{pokemon.height} m</strong>
              </div>
              <div>
                <span>Peso</span>
                <strong>{pokemon.weight} kg</strong>
              </div>
              <div>
                <span>Habilidades</span>
                <strong>{pokemon.abilities.map(capitalize).join(', ')}</strong>
              </div>
            </div>
          </div>
        </div>

        <PokemonStats stats={pokemon.stats} accentColor={accentColor} />
      </article>
    </section>
  );
}