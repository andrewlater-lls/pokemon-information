  export type PokemonListItem = {
  id: number
  name: string
  sprites: {
    front_default: string 
  }
}

export type PokemonList = {
  results: PokemonListItem[]
}

export type PokemonAbility = {
  ability: {
    name: string
    url: string
  }
}

export type PokemonBaseStat = {
  base_stat: number
  stat: {
    name: string
  }
}

export type PokemonDetails = {
  id: number
  name: string
  height: number
  weight: number
  abilities: PokemonAbility[]
  baseStats: PokemonBaseStat[]
  sprites: {
    front_default: string 
    back_default: string
  }
}