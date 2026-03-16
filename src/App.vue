<template>
  <div class="app">
    <header class="navbar">
      
      <div class="logo">
        <span class="icon">🎮</span> VueGameStore
      </div>
      
      <nav class="nav-links">
        <router-link to="/">Catàleg</router-link>
        <router-link to="/cart">Carret</router-link>
      </nav>

    </header>

    <main class="main-content">
      <router-view></router-view>
    </main>
    
  </div>
</template>

<style scoped>
/* Reseteo básico y fondo general */
.app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  min-height: 100vh;
  background-color: #ffffff;
}

/* Estilos de la barra oscura superior */
.navbar {
  background-color: #2c3e50; /* El azul oscuro de tu foto */
  color: white;
  display: flex;
  justify-content: space-between; /* Separa el logo a la izq y los links a la der */
  align-items: center;
  padding: 20px 40px;
  border-radius: 8px; /* Bordes ligeramente redondeados como en la imagen */
  margin: 20px auto;
  max-width: 1200px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Estilos del logo y título */
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon {
  font-size: 1.8rem;
}

/* Contenedor de los enlaces */
.nav-links {
  display: flex;
  gap: 15px;
}

/* Estilo general de los enlaces (inactivos) */
.nav-links a {
  text-decoration: none;
  color: #ecf0f1;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

/* Efecto al pasar el ratón por encima */
.nav-links a:hover {
  background-color: #34495e;
}

/* Magia de Vue: Clase automática para la página ACTIVA */
.nav-links a.router-link-exact-active {
  background-color: #2fb582; /* El color verde de la foto */
  color: white;
}

/* Contenedor donde se cargan las vistas (Catálogo o Carrito) */
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding-bottom: 40px;
}
</style>