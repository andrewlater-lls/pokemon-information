<script setup lang="ts">
    import type { PokemonDetails, PokemonAbility } from '~/shared/types/pokemon'
    import StatDetail from '~/components/statDetail.vue'
    import statTable from '~/components/statTable.vue'
    const route = useRoute()

    const { data } = await useFetch<PokemonDetails>(`/api/pokemon/${route.params.id}`)

    const abilityNames = computed(() => {
    return data.value?.abilities?.map((item: PokemonAbility) => item.ability.name.charAt(0).toUpperCase() + item.ability.name.slice(1)).join(', ') || ''
})
</script>

<template>
    <div class="profile">
      
        <div class="back">
             <NuxtLink to="/">Home</NuxtLink>
        </div>
        <div v-if="data"  class="profile-content">
            <div class="pokemon-name">
                <h2>{{ data.name }} </h2>
            </div>
         <div class="details-wrapper">
            <img :src="data.sprites.front_default" alt="Pokemon Image" class="thumbnail" />
            <div class="pokemon-details">
                
                
                <div class="details">
                    <StatDetail title="ID" :val="data.id" />
                    <StatDetail title="Height" :val="data.height" />
                    <StatDetail title="Weight" :val="data.weight" />
                    <StatDetail title="Abilities" :val="abilityNames" />
                </div>
                <div class="base-stats">
                    <StatTable :data="data" />
                </div>
               
            </div>
             
           
         </div>

      
        </div>
    </div>
</template>

<style scoped>
    .profile{
        margin: 15px;
        width: auto;
    }
    .profile-content {
        border: 1px solid #000;
        border-radius: 10px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        width: auto;
    }
    .pokemon-name{
        border-bottom: 1px solid #000;
        width: 100%;
        height: auto;
        display: flex;
        justify-content: center;
    }
    .details-wrapper{
        display: flex;
    }

    .pokemon-details {
        width: 100%;
    }
    .back{
        margin-bottom: 15px;
        font-size: 16px;
    }
    .details{
        margin-top: 15px;
    }
    .base-stats{
        margin-top: 15px;
    }
    .thumbnail{
        width: 300px;
        height:300px;
        object-fit: contain;
    }
    .info{
        font-size: 24px;
    }
    .title{
        font-weight: bold;
    }
</style>