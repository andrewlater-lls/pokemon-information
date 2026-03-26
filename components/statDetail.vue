<script setup lang="ts">
    defineProps({
        title: {
            type: String,
            default: ''
        },
        val: {
            type: [String, Number],
            default: ''
        }
    }) 
</script>

<template>
    <div class="stat-wrapper">
        <div class="title">{{ title }}:</div>
        <div class="value">{{ val }}</div>
    </div>  
</template>

<style scoped>
    .stat-wrapper{
        display: flex;
    align-items: center;
        gap: 10px;
     
    }
    .title{
        font-weight: bold;
        font-size: 20px;
    } 
    .value{
        font-size: 20px;
    }  
</style>    

