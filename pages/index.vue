<script setup lang="ts">

  import ThumnailCard from '~/components/thumbnailCard.vue';
  import {ref, computed} from 'vue';
  import Search from '~/components/search.vue';
  import type { PokemonList} from '~/shared/types/pokemon'

  const searchValue = ref(''); 
  const generation = ref(1);

  const Generations = [
    {id: 1, name: 'Generation 1', limit: 151, offset: 0},
    {id: 2, name: 'Generation 2', limit: 100, offset: 151},
    {id: 3, name: 'Generation 3', limit: 135, offset: 251},
    {id: 4, name: 'Generation 4', limit: 107, offset: 386},
    {id: 5, name: 'Generation 5', limit: 156, offset: 493},
    {id: 6, name: 'Generation 6', limit: 72, offset: 649},
    {id: 7, name: 'Generation 7', limit: 88, offset: 721},
    {id: 8, name: 'Generation 8', limit: 96, offset: 809},
    {id: 9, name: 'Generation 9', limit: 120, offset: 905},
  ]

  const selectedGeneration = computed(() =>
    Generations.find(gen => gen.id === generation.value)
  )

  const { data, pending, error } = await useFetch<PokemonList>('/api/pokemon', {
    query: computed(() => ({
      limit: selectedGeneration.value?.limit ?? 151,
      offset: selectedGeneration.value?.offset ?? 0,
    })),
  })

  const filteredList = computed(() => {
    const displayList = data.value?.results || [];

  if (!searchValue.value) {
    return displayList
  } 
    return displayList.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchValue.value.toLowerCase())
    );
  });

</script>

<template>
    <div class="pokemon-list">
       <div class="toolbar">
          <select v-model="generation" class="generations">
            <option v-for="gen in Generations" :key="gen.id" :value="gen.id">
                {{ gen.name }}
              </option>
          </select>
     
        <div class="search">
          <Search v-model="searchValue" />
        </div>
      </div>

      <div v-if="pending" class="loading">Loading...</div>
      <div v-else-if="error">Failed to load Pokémon.</div>
      <div v-if="data && !pending && !error" class="grid-container">
        <div v-for="pokemon in filteredList" :key="pokemon.name">
          <NuxtLink class="thumb-card" :to="`/profile/${pokemon.name}`"> 
            <ThumnailCard  :id="pokemon.id" :name="pokemon.name" :image="pokemon.sprites.front_default"/>
          </NuxtLink>
        </div>
      </div>
    </div>
</template>

<style scoped>



.toolbar {
  position: sticky;
  top: 90px;
  z-index: 900;
  display: flex;
  align-items: center;
  gap: 16px;
  background: #fff;
  padding: 0 10px;
  width: 100%;
  box-sizing: border-box;
}

.search {
  margin-left: auto;
  display: flex;
  justify-content: flex-end;
}

.generations{
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
  justify-content: flex-start;
  width: auto;
}
.pokemon-list{
  padding: 0 20px 15px 20px;
}

.loading, .error {
  text-align: center;
  margin-top: 20px;
  font-size: 18px;

}


.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
  justify-content: center;
}

.thumb-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}



</style>
