
export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const limit = Number(query.limit || 151)
  const offset = Number(query.offset || 0)

    const data = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    const list = await data.json();
   
    const results = await Promise.all(
        list.results.map(async (pokemon) => {
            const details = await fetch(pokemon.url);
            return details.json();
        }
    )
    )
   
    return{count: list.count, next: list.next, previous: list.previous, results}
})