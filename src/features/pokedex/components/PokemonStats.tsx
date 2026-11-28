import type{ PokemonStat } from '../../../types/pokemon.types';
import { capitalize } from '../../../utils/formatters';

interface PokemonStatsProps {
  stats: PokemonStat[];
  accentColor: string;
}

const MAX_STAT_VALUE = 255;

export function PokemonStats({ stats, accentColor }: PokemonStatsProps) {
  return (
    <div className="pokemon-stats">
      <h3>Estadísticas Base</h3>
      <ul className="stats-list">
        {stats.map((stat) => {
          const percentage = Math.min(
            100,
            Math.round((stat.baseStat / MAX_STAT_VALUE) * 100)
          );

          return (
            <li key={stat.name} className="stat-row">
              <span className="stat-name">{capitalize(stat.name)}</span>
              <span className="stat-value">{stat.baseStat}</span>
              <div className="stat-bar-bg">
                <div
                  className="stat-bar-fill"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: accentColor,
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}