<template>
  <div class="game-card">
    <img :src="game.image" :alt="game.title" class="game-image" />
    
    <div class="game-info">
      <h3 class="game-title">{{ game.title }}</h3>
      <p class="game-price">{{ game.price }} €</p>
      
      <button class="add-button" @click="afegirAmbMissatge">
        Afegir al carret
      </button>

      <p v-if="showMessage" class="success-msg">
         Afegit correctament!
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue' // Importamos ref para hacer la variable reactiva
import { useCartStore } from '@/stores/CartStore'

const props = defineProps({
  game: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

// 1. Variable para controlar si el mensaje es visible o no
const showMessage = ref(false)

// 2. Función para añadir al carrito y mostrar el temporizador
const afegirAmbMissatge = () => {
  // Guardamos el juego en el store de Pinia
  cartStore.addGame(props.game)
  
  // Mostramos el mensaje de éxito
  showMessage.value = true
  
  // Ocultamos el mensaje automáticamente después de 2 segundos (2000 milisegundos)
  setTimeout(() => {
    showMessage.value = false
  }, 2000)
}
</script>

<style scoped>
/* Conservemos los estilos que ya tenías para la tarjeta */
.game-card {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.game-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.game-info {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.game-title {
  font-size: 1.1rem;
  margin: 0 0 8px 0;
  color: #333;
}

.game-price {
  font-size: 1.2rem;
  color: #2fb582;
  font-weight: bold;
  margin: 0 0 16px 0;
}

.add-button {
  margin-top: auto;
  background-color: #34495e;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;
}

.add-button:hover {
  background-color: #2c3e50;
}

/* --- ESTILOS NUEVOS PARA EL MENSAJE --- */
.success-msg {
  color: #2fb582; /* Mismo tono verde del precio */
  font-size: 0.9rem;
  font-weight: bold;
  margin-top: 12px;
  text-align: center;
  /* Una pequeña animación para que aparezca suavemente */
  animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>