<template>
    <div class="header">
        <img src="~public/pokemon.png" alt="Pokemon" class="icon" />
    </div>
</template>

<style scoped>
.header {
    position: fixed;
    background-color: #fff;
    top: 0;
    z-index: 1000;
    width: 100%;
    height: 60px;
    border-bottom: 1px solid #ccc;
    padding-top: 15px;
    padding-bottom: 15px;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
}
.icon {

    width: 150px;
    height: 50px;
}
</style>    