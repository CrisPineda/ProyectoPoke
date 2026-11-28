export type PokemonTypeName =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy';

export interface PokemonListResponse {

  count: number;
  next: string | null;
  previous: string | null;

  results: {
    name: string;
    url: string;

  }[];

}

export interface PokemonStat {

  name: string;
  baseStat: number;

}

export interface Pokemon {

  id: number;
  name: string;
  image: string;
  types: PokemonTypeName[];
  height: number; // en metros
  weight: number; // en kilogramos
  abilities: string[];
  stats: PokemonStat[];

}


export interface RawPokemonResponse {

  id: number;
  name: string;
  height: number;
  weight: number;

  sprites: {

    front_default: string | null;

    other?: {

      'official-artwork'?: {

        front_default: string | null;

      };
    };
  };


  types: {

    slot: number;

    type: {

      name: PokemonTypeName;

    };

  }[];

  abilities: {

    ability: {

      name: string;
      
    };

  }[];


  stats: {

    base_stat: number;

    stat: {

      name: string;

    };

  }[];


}