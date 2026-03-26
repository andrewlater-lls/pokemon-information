<script setup >
    defineProps({
    modelValue: {
        type: String,
        default: ''
    }
    })  
    defineEmits(['update:modelValue'])
</script>

<template>
    <div class="search-container">
        <input  type="text" placeholder="Search for a Pokemon..." :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" />
    </div>
</template>

<style scoped>
    .search-container{
        margin-bottom: 15px;
        margin-top: 15px;
    }
    .search-container input{
        width: 300px;
        padding: 8px;
        border-radius: 4px;
        border: 1px solid #ccc;
    }
</style>