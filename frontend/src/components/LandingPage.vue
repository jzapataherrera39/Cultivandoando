<script setup>
import logoImg from '../assets/Cultivando.png';

// Definimos el evento que este componente puede emitir
defineEmits(['entrar']);
</script>

<template>
  <div class="landing-container">
    <div class="landing-content">
      <img :src="logoImg" alt="Logo Cultivandoando" class="logo-entrada" />
      <h1>Cultivandoando</h1>
      <p class="slogan">Salud, Producción y Bienestar Natural</p>
      <button @click="$emit('entrar')" class="btn-entrar">
        Ingresar a la Tienda 🌿
      </button>
    </div>
  </div>
</template>

<style scoped>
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
</style>