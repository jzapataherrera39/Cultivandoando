<script setup>
import { ref } from 'vue';
import { useCartStore } from './stores/cart';

// Importamos los nuevos componentes
import LandingPage from './components/LandingPage.vue';
import StoreHeader from './components/StoreHeader.vue';
import ProductList from './components/ProductList.vue';
import ShoppingCart from './components/ShoppingCart.vue';

const store = useCartStore();
const mostrarLanding = ref(true);
const pestanaActiva = ref('salud'); 

// Funciones simples para cambiar el estado visual
const entrarALaTienda = () => {
    mostrarLanding.value = false;
};

const cambiarPestana = (tipo) => {
    pestanaActiva.value = tipo;
};
</script>

<template>
  <LandingPage v-if="mostrarLanding" @entrar="entrarALaTienda" />

  <div v-else class="container">
    
    <StoreHeader />

    <div class="tabs">
      <button :class="{ active: pestanaActiva === 'salud' }" @click="cambiarPestana('salud')">
         🍃 Bienestar
      </button>
      <button :class="{ active: pestanaActiva === 'produccion' }" @click="cambiarPestana('produccion')">
        🌱 Producción
      </button>
      <button :class="{ active: pestanaActiva === 'terapeutica' }" @click="cambiarPestana('terapeutica')">
        🍃 Terapéutica
      </button>
    </div>

    <ProductList 
        v-if="pestanaActiva === 'salud'"
        :productos="store.productosSalud" 
        tipo-borde="salud-border"
        icono="🏥"
    />

    <ProductList 
        v-if="pestanaActiva === 'produccion'"
        :productos="store.productosProduccion" 
        tipo-borde="prod-border"
        icono="🌱"
    />

    <ProductList 
        v-if="pestanaActiva === 'terapeutica'"
        :productos="store.productosTerapeuticos" 
        tipo-borde="tera-border"
        icono="🍃"
    />

    <ShoppingCart />

  </div>
</template>

<style scoped>
/* Estilos globales del layout */
.container { max-width: 900px; margin: 0 auto; font-family: 'Segoe UI', sans-serif; padding: 20px; color: #333; }
.tabs { display: flex; justify-content: center; gap: 10px; margin-bottom: 30px; }
.tabs button { padding: 12px 25px; cursor: pointer; border: none; background: #e0e0e0; border-radius: 8px 8px 0 0; font-weight: bold; }
.tabs button.active { background: #42b983; color: white; }
</style>