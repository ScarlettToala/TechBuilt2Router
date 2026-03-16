import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { groupBy } from 'lodash'

export const useCartStore = defineStore('cart', () => {

  /* ==========================================
     1. ESTAT (State) - 0,5 punts
  ========================================== */
  // Array plano llamado cartItems, inicialmente vacío.
  const cartItems = ref([])

  /* ==========================================
     2. ACCIONS (Actions) - 1,5 punts
  ========================================== */

  // addGame: Hace un simple push del objeto al array.
  const addGame = (game) => {
    cartItems.value.push(game)
  }

  // decreaseQuantity: Busca la primera instancia y la elimina (resta 1 unidad).
  const decreaseQuantity = (gameId) => {
    // Encontramos el índice del primer elemento que coincida
    const index = cartItems.value.findIndex(item => item.id === gameId)

    // Si existe (es distinto a -1), lo borramos usando splice
    if (index !== -1) {
      cartItems.value.splice(index, 1)
    }
  }

  // removeGame: Filtra el array para eliminar TODAS las instancias de ese juego.
  const removeGame = (gameId) => {
    cartItems.value = cartItems.value.filter(item => item.id !== gameId)
  }


  /* ==========================================
     3. GETTERS - 2,5 punts
  ========================================== */

  // totalPrice: Calcula la suma total de los precios.
  const totalPrice = computed(() => {
    return cartItems.value.reduce((acumulador, item) => acumulador + item.price, 0)
  })

  // groupedCart: Usa exclusivametne groupBy de lodash para agrupar por id.
  const groupedCart = computed(() => {
    // Lodash hace todo el trabajo mágico con solo decirle la propiedad 'id'
    return groupBy(cartItems.value, 'id')
  })


  // Retornamos todo lo que necesitamos exponer al resto de la app
  return {
    cartItems,
    addGame,
    decreaseQuantity,
    removeGame,
    totalPrice,
    groupedCart
  }
})