<script setup>
import { ref } from 'vue';

const mostrarMision = ref(false);
</script>

<template>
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
</template>

<style scoped>
.main-header { text-align: center; margin-bottom: 30px; }
.btn-info { background: none; border: 1px solid #333; padding: 5px 15px; cursor: pointer; border-radius: 20px; margin-top: 10px; }
.mission-vision-container { display: flex; gap: 20px; margin-top: 20px; text-align: left; background: #f4f8fb; padding: 20px; border-radius: 12px; }
.mv-card { flex: 1; }
.mv-card h3 { border-bottom: 2px solid #42b983; display: inline-block; }
</style>