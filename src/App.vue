<template>
  <div id="app">
    <header>
      <h1>My blog</h1>
      <nav>
        <router-link to="/"> Ana Sayfa</router-link>
      </nav>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>

header {
  line-height: 1.5;
}

header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

</style>
