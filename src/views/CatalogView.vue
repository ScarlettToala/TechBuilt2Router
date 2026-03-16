<template>
  <div class="catalog-view">
    <h2 class="title">Catàleg de Jocs</h2>

    <p v-if="gamesStore.loading" class="loading">Carregant jocs...</p>

    <div v-else class="games-grid">
      <GameCard 
        v-for="game in gamesStore.games" 
        :key="game.id" 
        :game="game" 
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useGamesStore } from '@/stores/games'
import GameCard from '@/components/GameCard.vue'

// Inicializamos el store de juegos
const gamesStore = useGamesStore()

// Al montar la vista, cargamos los datos
onMounted(() => {
  gamesStore.loadGames()
})
</script>

<style scoped>
.catalog-view {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto; /* Centra el catálogo en la pantalla */
}

.title {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
  font-size: 1.8rem;
}

.loading {
  text-align: center;
  font-size: 1.2rem;
  color: #666;
}

/* CSS Grid para hacer la cuadrícula como en la foto */
.games-grid {
  display: grid;
  /* Crea columnas que se adaptan: mínimo 300px, máximo 1 fracción */
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px; /* Espacio entre las tarjetas */
}
</style>