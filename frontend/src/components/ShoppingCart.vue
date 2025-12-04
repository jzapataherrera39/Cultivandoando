<script setup>
import { ref } from 'vue';
import { useCartStore } from '../stores/cart';

const store = useCartStore();
const direccionEnvio = ref('');
const whatsappNumero = '573236318731';

const formatoMoneda = (valor) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(valor);
}

const finalizarPedido = () => {
    if (store.carrito.length === 0) return alert("El carrito está vacío");
    
    if (!direccionEnvio.value.trim()) {
        return alert("⚠️ Por favor, escribe tu dirección de envío antes de confirmar.");
    }

    const listaProductos = store.carrito.map(p => `- ${p.nombre} (${formatoMoneda(p.precio)})`).join('%0A');
    const total = formatoMoneda(store.totalPagar);
    const direccion = direccionEnvio.value; 
    
    const mensaje = `Hola, este es mi pedido:%0A${listaProductos}%0A%0ATotal a pagar: ${total}%0A%0A📍 Dirección de envío: ${direccion}%0A%0AEnvío el comprobante de pago a continuación 👇`;
    
    window.open(`https://wa.me/${whatsappNumero}?text=${mensaje}`, '_blank');
    
    store.vaciarCarrito();
    direccionEnvio.value = ''; 
};
</script>

<template>
  <div class="checkout-section">
    <h2>🛒 Tu Pedido</h2>
    <div v-if="store.carrito.length > 0">
      <ul>
          <li v-for="(item, index) in store.carrito" :key="index">
              {{ item.nombre }} - <b>{{ formatoMoneda(item.precio) }}</b>
          </li>
      </ul>
      <h3 class="total">Total: {{ formatoMoneda(store.totalPagar) }}</h3>
      
      <div class="payment-area">
          <p class="instruction">
              1. Escanea el QR y paga. <br>
              2. <b>Ingresa tu dirección</b> y envía el pedido. <br>
              3. Adjunta la captura del pago en WhatsApp.
          </p>
          
          <div class="qr-placeholder">
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QR" width="120">
          </div>

          <div class="form-group">
              <label for="direccion">📍 ¿A dónde te lo enviamos?</label>
              <textarea 
                  id="direccion" 
                  v-model="direccionEnvio" 
                  placeholder="Escribe tu dirección, barrio y ciudad aquí..."
                  class="address-input"
                  rows="3"
              ></textarea>
          </div>
          
          <button class="btn-whatsapp" @click="finalizarPedido">
              Enviar Pedido a WhatsApp 📲
          </button>
      </div>
    </div>
    <p v-else>El carrito está vacío.</p>
  </div>
</template>

<style scoped>
.checkout-section { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 -2px 10px rgba(0,0,0,0.1); }
.total { font-size: 1.5rem; color: #2c3e50; }
.payment-area { margin-top: 20px; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
.instruction { margin-bottom: 15px; line-height: 1.6; color: #555; }
.qr-placeholder img { margin: 10px auto; display: block; }
.form-group { margin: 20px 0; text-align: left; max-width: 400px; margin-left: auto; margin-right: auto; }
.form-group label { display: block; font-weight: bold; margin-bottom: 5px; color: #2c3e50; }
.address-input { width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; font-family: inherit; resize: vertical; box-sizing: border-box;}
.address-input:focus { border-color: #42b983; outline: none; }
.btn-whatsapp { 
    background-color: #25D366; color: white; border: none; 
    padding: 15px 40px; font-size: 1.1rem; cursor: pointer; 
    border-radius: 50px; margin-top: 10px; font-weight: bold; 
    width: 100%; transition: background-color 0.3s;
}
.btn-whatsapp:hover { background-color: #128C7E; }
</style>