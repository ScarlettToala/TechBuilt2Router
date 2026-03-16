<template>
  <div class="cart-view">
    <h2 class="title">El teu Carret</h2>

    <div v-if="Object.keys(cartStore.groupedCart).length === 0" class="empty-cart">
      El teu carret està buit. Afegeix alguns jocs!
    </div>

    <div v-else class="cart-container">
      
      <div v-for="(group, id) in cartStore.groupedCart" :key="id" class="cart-item">
        
        <div class="item-details">
          <h3 class="item-title">{{ group[0].title }}</h3>
          
          <p class="item-price">
            {{ group[0].price }} € x {{ group.length }} = {{ group[0].price * group.length }} €
          </p>
        </div>

        <div class="item-actions">
          <button class="btn-qty" @click="cartStore.addGame(group[0])">+</button>
          
          <button class="btn-qty" @click="cartStore.decreaseQuantity(group[0].id)">-</button>
          
          <button class="btn-remove" @click="cartStore.removeGame(group[0].id)">Eliminar</button>
        </div>
        
      </div>

      <div class="cart-total">
        <h3>Total: {{ cartStore.totalPrice }} €</h3>
      </div>
      
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/CartStore'

// Inicializamos el store del carrito
const cartStore = useCartStore()
</script>

<style scoped>
.cart-view {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: sans-serif;
}

.title {
  font-size: 1.8rem;
  margin-bottom: 30px;
  color: #111;
  border-bottom: 2px solid #333; /* Una línea para separar el título */
  padding-bottom: 10px;
}

.empty-cart {
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  margin-top: 50px;
}

.cart-item {
  display: flex;
  justify-content: space-between; /* Separa el texto de los botones */
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid #eaeaea; /* La línea finita entre juegos de la foto */
}

.item-details {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.item-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: bold;
  color: #222;
}

.item-price {
  margin: 0;
  color: #555;
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 8px; /* Espacio entre los botones */
}

.btn-qty {
  background-color: #f5f5f5;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 4px 10px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  color: #333;
}

.btn-qty:hover {
  background-color: #e0e0e0;
}

.btn-remove {
  background-color: #ff4d4f; /* El rojo característico de la foto */
  color: white;
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: bold;
}

.btn-remove:hover {
  background-color: #d9363e;
}

.cart-total {
  text-align: right;
  margin-top: 30px;
  font-size: 1.4rem;
  color: #111;
}
</style>