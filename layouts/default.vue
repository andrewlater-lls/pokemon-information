<template>
  <div class="container">
    <header>
        <PokeHeader />
    </header>
    
    <main class="main">
      <NuxtPage />
    </main>
    <footer>
       <PokeFooter />
    </footer>
 
  </div>
</template>

<style>
    .container{
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    .main{
        max-width: 1200px;
        width: 100%;
        margin: 90px auto 0 auto;
        flex-grow: 1;
    }
</style>