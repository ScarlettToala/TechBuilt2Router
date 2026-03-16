import {ref} from 'vue'
import {defineStore} from 'pinia'

export const useGamesStore = defineStore('gamesStore', () =>{
    
    //Guardamos los componentes de games
    const games = ref([])
    //simula la carga de datos
    const loading = ref(false)

    /*Función*/
    async function loadGames(){
        loading.value = true //conforme ha entrado

        //Importa dinámicamente el json devolviendo una promesa
        const data = await import('@/data/games.json')
        games.value = data.default
        
        // data.default recibe un array con los objetos del jsonpero se ve de etsa forma {default:[{producto},{producto},...]}
        loading.value = false //Vuelve al estado inicial
    }

    return {games, loading, loadGames}
})