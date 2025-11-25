<script setup>
import { ref } from 'vue';
import { useCartStore } from './stores/cart';
import axios from 'axios';

const store = useCartStore();
// Ahora 'terapeutica' es una opción válida
const pestanaActiva = ref('salud'); 
const archivoSeleccionado = ref(null);
const whatsappNumero = '573000000000'; 
const mostrarMision = ref(false); // Para mostrar/ocultar la info institucional

const cambiarPestana = (tipo) => {
    pestanaActiva.value = tipo;
};

const onFileChange = (e) => {
    archivoSeleccionado.value = e.target.files[0];
};

const finalizarPedido = async () => {
    if (store.carrito.length === 0) return alert("El carrito está vacío");
    if (!archivoSeleccionado.value) return alert("Por favor sube el comprobante");

    const formData = new FormData();
    formData.append('comprobante', archivoSeleccionado.value);

    try {
        await axios.post('http://localhost:3000/api/upload-comprobante', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });

        const listaProductos = store.carrito.map(p => `- ${p.nombre} ($${p.precio})`).join('%0A');
        const total = store.totalPagar;
        const mensaje = `Hola, mi pedido es:%0A${listaProductos}%0A%0ATotal: $${total}%0A%0AAdjunto comprobante en el sistema.`;
        
        window.open(`https://wa.me/${whatsappNumero}?text=${mensaje}`, '_blank');
        
        store.vaciarCarrito();
        archivoSeleccionado.value = null;
    } catch (error) {
        console.error(error);
        alert("Error al subir comprobante");
    }
};
</script>

<template>
  <div class="container">
    
    <header class="main-header">
      <h1>Tienda Integral</h1>
      <button @click="mostrarMision = !mostrarMision" class="btn-info">
        {{ mostrarMision ? 'Ocultar Info 🔼' : 'Conócenos (Misión/Visión) 🔽' }}
      </button>

      <div v-if="mostrarMision" class="mission-vision-container">
        <div class="mv-card">
          <h3>🚀 Misión</h3>
          <p>Proveer soluciones integrales de salud, producción agrícola y terapias naturales, conectando la sabiduría de la tierra con el bienestar moderno de nuestra comunidad.</p>
        </div>
        <div class="mv-card">
          <h3>👁️ Visión</h3>
          <p>Ser reconocidos en la región como el principal aliado para el bienestar físico y productivo, fomentando el uso responsable de recursos naturales y medicinales.</p>
        </div>
      </div>
    </header>

    <div class="tabs">
      <button :class="{ active: pestanaActiva === 'salud' }" @click="cambiarPestana('salud')">
        🏥 Salud
      </button>
      <button :class="{ active: pestanaActiva === 'produccion' }" @click="cambiarPestana('produccion')">
        🌱 Producción
      </button>
      <button :class="{ active: pestanaActiva === 'terapeutica' }" @click="cambiarPestana('terapeutica')">
        🍃 Terapéutica
      </button>
    </div>

    <div class="product-grid">
      
      <div v-if="pestanaActiva === 'salud'" v-for="prod in store.productosSalud" :key="prod.id" class="card salud-border">
        <div class="card-icon">🏥</div>
        <h3>{{ prod.nombre }}</h3>
        <p class="price">${{ prod.precio }}</p>
        <button @click="store.agregarAlCarrito(prod)">Agregar</button>
      </div>

      <div v-if="pestanaActiva === 'produccion'" v-for="prod in store.productosProduccion" :key="prod.id" class="card prod-border">
        <div class="card-icon">🌱</div>
        <h3>{{ prod.nombre }}</h3>
        <p class="price">${{ prod.precio }}</p>
        <button @click="store.agregarAlCarrito(prod)">Agregar</button>
      </div>

      <div v-if="pestanaActiva === 'terapeutica'" v-for="prod in store.productosTerapeuticos" :key="prod.id" class="card tera-border">
        <div class="card-icon">🍃</div>
        <h3>{{ prod.nombre }}</h3>
        <p class="price">${{ prod.precio }}</p>
        <button @click="store.agregarAlCarrito(prod)">Agregar</button>
      </div>

    </div>

    <div class="checkout-section">
      <h2>🛒 Tu Pedido</h2>
      <div v-if="store.carrito.length > 0">
        <ul>
            <li v-for="(item, index) in store.carrito" :key="index">
                {{ item.nombre }} - <b>${{ item.precio }}</b>
            </li>
        </ul>
        <h3 class="total">Total: ${{ store.totalPagar }}</h3>
        
        <div class="payment-area">
            <p class="instruction">1. Paga al QR | 2. Sube foto | 3. Enviar</p>
            <div class="qr-placeholder">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR" width="120">
            </div>
            <input type="file" @change="onFileChange" accept="image/*" class="file-input"/>
            <button class="btn-whatsapp" @click="finalizarPedido">Confirmar en WhatsApp 📲</button>
        </div>
      </div>
      <p v-else>El carrito está vacío.</p>
    </div>

  </div>
</template>

<style scoped>
/* Estilos Generales */
.container { max-width: 900px; margin: 0 auto; font-family: 'Segoe UI', sans-serif; padding: 20px; color: #333; }

/* Estilos Misión/Visión */
.main-header { text-align: center; margin-bottom: 30px; }
.btn-info { background: none; border: 1px solid #333; padding: 5px 15px; cursor: pointer; border-radius: 20px; font-size: 0.9rem; margin-top: 10px;}
.mission-vision-container {
    display: flex; gap: 20px; margin-top: 20px; text-align: left;
    background: #f4f8fb; padding: 20px; border-radius: 12px;
}
.mv-card { flex: 1; padding: 10px; }
.mv-card h3 { color: #2c3e50; border-bottom: 2px solid #42b983; display: inline-block; }

/* Tabs */
.tabs { display: flex; justify-content: center; gap: 10px; margin-bottom: 30px; }
.tabs button { padding: 12px 25px; cursor: pointer; border: none; background: #e0e0e0; border-radius: 8px 8px 0 0; font-weight: bold; transition: 0.3s; }
.tabs button.active { background: #42b983; color: white; transform: scale(1.05); }

/* Productos */
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; margin-bottom: 40px; }
.card { border: 1px solid #eee; padding: 20px; border-radius: 12px; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: transform 0.2s; background: white; }
.card:hover { transform: translateY(-5px); }
.card h3 { font-size: 1.1rem; margin: 10px 0; }
.price { color: #42b983; font-weight: bold; font-size: 1.2rem; }
.card button { background: #333; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; }

/* Bordes de colores por categoría */
.salud-border { border-top: 5px solid #3498db; }
.prod-border { border-top: 5px solid #e67e22; }
.tera-border { border-top: 5px solid #9b59b6; } /* Morado para terapéutico */

.card-icon { font-size: 2rem; margin-bottom: 10px; }

/* Checkout */
.checkout-section { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 -2px 10px rgba(0,0,0,0.1); }
.total { font-size: 1.5rem; color: #2c3e50; }
.payment-area { margin-top: 20px; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
.btn-whatsapp { background-color: #25D366; color: white; border: none; padding: 15px 40px; font-size: 1.1rem; cursor: pointer; border-radius: 50px; margin-top: 15px; font-weight: bold; display: block; width: 100%; }
.btn-whatsapp:hover { background-color: #128C7E; }
.file-input { margin: 15px 0; display: block; margin-left: auto; margin-right: auto; }

/* Responsive para movil */
@media (max-width: 600px) {
    .mission-vision-container { flex-direction: column; }
    .tabs { flex-wrap: wrap; }
    .tabs button { flex: 1 1 30%; font-size: 0.9rem; }
}
</style>