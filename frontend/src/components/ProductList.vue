<script setup>
import { useCartStore } from '../stores/cart';

const props = defineProps({
  productos: {
    type: Array,
    required: true
  },
  tipoBorde: {
    type: String,
    default: ''
  },
  // Ya no necesitamos el prop 'icono' obligatoriamente si usamos fotos,
  // pero podemos dejarlo como respaldo.
  icono: {
    type: String,
    default: '📦'
  }
});

const store = useCartStore();

const formatoMoneda = (valor) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(valor);
}
</script>

<template>
  <div class="product-grid">
    <div v-if="productos.length > 0" v-for="prod in productos" :key="prod.id" class="card" :class="tipoBorde">
      
      <div v-if="prod.imagen" class="image-container">
          <img :src="prod.imagen" :alt="prod.nombre" class="product-img" />
      </div>
      <div v-else class="card-icon">{{ icono }}</div>

      <h3>{{ prod.nombre }}</h3>
      <p class="price">{{ formatoMoneda(prod.precio) }}</p>
      <button @click="store.agregarAlCarrito(prod)">Agregar</button>
    </div>
    
    <div v-else class="error-msg">
      <p>⚠️ No hay productos disponibles en esta categoría.</p>
    </div>
  </div>
</template>

<style scoped>
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; margin-bottom: 40px; }
.card { border: 1px solid #eee; padding: 20px; border-radius: 12px; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); background: white; transition: transform 0.2s; }
.card:hover { transform: translateY(-5px); }

/* Estilos para la imagen */
.image-container {
    width: 100%;
    height: 150px; /* Altura fija para uniformidad */
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 10px;
    overflow: hidden;
    border-radius: 8px;
}
.product-img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* Esto hace que la imagen llene el espacio sin deformarse */
}

.card h3 { margin: 10px 0; font-size: 1.1rem; }
.price { color: #42b983; font-weight: bold; font-size: 1.2rem; }
.card button { background: #333; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; }
.error-msg { grid-column: 1 / -1; text-align: center; padding: 20px; background: #fff3cd; color: #856404; border-radius: 8px; }

/* Clases de bordes */
.salud-border { border-top: 5px solid #3498db; }
.prod-border { border-top: 5px solid #e67e22; }
.tera-border { border-top: 5px solid #9b59b6; }
.card-icon { font-size: 2rem; margin-bottom: 10px; }
</style>