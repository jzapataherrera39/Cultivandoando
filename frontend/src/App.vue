<script setup>
import { ref } from 'vue';
import { useCartStore } from './stores/cart';
import logoImg from './assets/Cultivando.png'; 

const store = useCartStore();

// --- LÓGICA DE LA APP ---
const pestanaActiva = ref('salud'); 
const whatsappNumero = '573236318731'; // ¡Tu número real!
const mostrarMision = ref(false);
const mostrarLanding = ref(true); 

// NUEVO: Variable para la dirección
const direccionEnvio = ref('');

const entrarALaTienda = () => {
    mostrarLanding.value = false;
};

const cambiarPestana = (tipo) => {
    pestanaActiva.value = tipo;
};

const finalizarPedido = () => {
    if (store.carrito.length === 0) return alert("El carrito está vacío");
    
    // 1. VALIDACIÓN: Obligar a escribir dirección
    if (!direccionEnvio.value.trim()) {
        return alert("⚠️ Por favor, escribe tu dirección de envío antes de confirmar.");
    }

    // 2. Preparamos los datos
    const listaProductos = store.carrito.map(p => `- ${p.nombre} ($${p.precio})`).join('%0A');
    const total = store.totalPagar;
    const direccion = direccionEnvio.value; // Capturamos la dirección
    
    // 3. Creamos el mensaje INCLUYENDO LA DIRECCIÓN
    const mensaje = `Hola, este es mi pedido:%0A${listaProductos}%0A%0ATotal a pagar: $${total}%0A%0A📍 Dirección de envío: ${direccion}%0A%0AEnvío el comprobante de pago a continuación 👇`;
    
    window.open(`https://wa.me/${whatsappNumero}?text=${mensaje}`, '_blank');
    
    // Limpieza post-envío
    store.vaciarCarrito();
    direccionEnvio.value = ''; 
};
</script>

<template>
  <div v-if="mostrarLanding" class="landing-container">
      <div class="landing-content">
          <img src="./assets/Cultivando.png" alt="Logo Cultivandoando" class="logo-entrada" />
          <h1>Cultivandoando</h1>
          <p class="slogan">Salud, Producción y Bienestar Natural</p>
          <button @click="entrarALaTienda" class="btn-entrar">
            Ingresar a la Tienda 🌿
          </button>
      </div>
  </div>

  <div v-else class="container">
    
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

      <div v-if="pestanaActiva === 'terapeutica' && store.productosTerapeuticos" v-for="prod in store.productosTerapeuticos" :key="prod.id" class="card tera-border">
        <div class="card-icon">🍃</div>
        <h3>{{ prod.nombre }}</h3>
        <p class="price">${{ prod.precio }}</p>
        <button @click="store.agregarAlCarrito(prod)">Agregar</button>
      </div>
      <div v-else-if="pestanaActiva === 'terapeutica'" class="error-msg">
          <p>⚠️ No se encontraron productos terapéuticos.</p>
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
  </div>
</template>

<style scoped>
/* ESTILOS LANDING */
.landing-container {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(135deg, #e0f7fa 0%, #f1f8e9 100%);
    display: flex; justify-content: center; align-items: center; z-index: 9999; text-align: center;
}
.landing-content {
    background: white; padding: 40px; border-radius: 20px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.1); max-width: 400px; width: 90%;
    animation: fadeIn 0.8s ease-out;
}
.logo-entrada { width: 150px; height: auto; margin-bottom: 20px; }
.slogan { font-size: 1.1rem; color: #555; margin-bottom: 30px; font-style: italic; }
.btn-entrar {
    background: #42b983; color: white; font-size: 1.2rem; padding: 12px 30px;
    border: none; border-radius: 50px; cursor: pointer; transition: transform 0.2s;
    box-shadow: 0 4px 10px rgba(66, 185, 131, 0.3);
}
.btn-entrar:hover { transform: scale(1.05); }
@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

/* ESTILOS GENERALES */
.container { max-width: 900px; margin: 0 auto; font-family: 'Segoe UI', sans-serif; padding: 20px; color: #333; }
.main-header { text-align: center; margin-bottom: 30px; }
.btn-info { background: none; border: 1px solid #333; padding: 5px 15px; cursor: pointer; border-radius: 20px; margin-top: 10px; }
.mission-vision-container { display: flex; gap: 20px; margin-top: 20px; text-align: left; background: #f4f8fb; padding: 20px; border-radius: 12px; }
.mv-card { flex: 1; }
.mv-card h3 { border-bottom: 2px solid #42b983; display: inline-block; }
.tabs { display: flex; justify-content: center; gap: 10px; margin-bottom: 30px; }
.tabs button { padding: 12px 25px; cursor: pointer; border: none; background: #e0e0e0; border-radius: 8px 8px 0 0; font-weight: bold; }
.tabs button.active { background: #42b983; color: white; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; margin-bottom: 40px; }
.card { border: 1px solid #eee; padding: 20px; border-radius: 12px; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); background: white; }
.card h3 { margin: 10px 0; font-size: 1.1rem; }
.price { color: #42b983; font-weight: bold; font-size: 1.2rem; }
.card button { background: #333; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; }
.salud-border { border-top: 5px solid #3498db; }
.prod-border { border-top: 5px solid #e67e22; }
.tera-border { border-top: 5px solid #9b59b6; }
.card-icon { font-size: 2rem; margin-bottom: 10px; }

/* CHECKOUT & FORMULARIO */
.checkout-section { background: white; padding: 25px; border-radius: 15px; box-shadow: 0 -2px 10px rgba(0,0,0,0.1); }
.total { font-size: 1.5rem; color: #2c3e50; }
.payment-area { margin-top: 20px; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
.instruction { margin-bottom: 15px; line-height: 1.6; color: #555; }
.qr-placeholder img { margin: 10px auto; display: block; }

/* Estilos del campo de dirección */
.form-group { margin: 20px 0; text-align: left; max-width: 400px; margin-left: auto; margin-right: auto; }
.form-group label { display: block; font-weight: bold; margin-bottom: 5px; color: #2c3e50; }
.address-input { 
    width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; 
    font-family: inherit; resize: vertical; box-sizing: border-box;
}
.address-input:focus { border-color: #42b983; outline: none; }

.btn-whatsapp { 
    background-color: #25D366; color: white; border: none; 
    padding: 15px 40px; font-size: 1.1rem; cursor: pointer; 
    border-radius: 50px; margin-top: 10px; font-weight: bold; 
    width: 100%; transition: background-color 0.3s;
}
.btn-whatsapp:hover { background-color: #128C7E; }
</style>