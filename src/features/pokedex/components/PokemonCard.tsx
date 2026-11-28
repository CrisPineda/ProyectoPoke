import { Link } from 'react-router-dom';
import type{ Pokemon } from '../../../types/pokemon.types';
import { formatPokemonId, capitalize } from '../../../utils/formatters';
import { TYPE_COLORS } from '../../../utils/typeColors';
import { TypeBadge } from '../../../components/TypeBadge';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const primaryColor = TYPE_COLORS[pokemon.types[0]];

  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      className="pokemon-card"
      style={{ borderTop: `4px solid ${primaryColor}` }}
    >
      <span className="pokemon-card-id">{formatPokemonId(pokemon.id)}</span>

      <div className="pokemon-card-img-wrap">
        <img
          src={pokemon.image}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <h3 className="pokemon-card-name">{capitalize(pokemon.name)}</h3>

      <div className="pokemon-card-types">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </Link>
  );
}