import type{ PokemonTypeName } from '../types/pokemon.types';
import { TYPE_COLORS } from '../utils/typeColors';
import { capitalize } from '../utils/formatters';

interface TypeBadgeProps {
  type: PokemonTypeName;
}

export function TypeBadge({ type }: TypeBadgeProps) {
  return (
    <span
      className="type-badge"
      style={{ backgroundColor: TYPE_COLORS[type] }}
    >
      {capitalize(type)}
    </span>
  );
}