
export default defineEventHandler(async (event) => {
    const id = getRouterParam(event, 'id');
  
    const data = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    return data.json();
})