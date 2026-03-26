<script setup lang="ts">
defineProps({
    id: {
        type: Number,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    }
})
</script>

<template >
    <div class="thumbnail-card">
        <img class="thumbnail-img" :src="image" alt={{id}} />
        <h5 class="info">#{{ id }}</h5>
        <h3 class="info">{{ name }}</h3>
    </div>
</template>

<style scoped>
    .thumbnail-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 150px;
        height: auto;
        border-radius: 10px;
        border: 1px solid #ccc;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 5px;
    }
    .thumbnail-card:hover {
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        transform: translateY(-2px);
        transition: all 0.3s ease;
    }
    .thumbnail-img{
        width: 100px;
        height: 100px;
        object-fit: contain;
    }
    .info{
        margin: 5px;
    }
</style>