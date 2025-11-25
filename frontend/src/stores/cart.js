// src/stores/cart.js
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useCartStore = defineStore('cart', () => {
    // Estado: Productos de Salud
    const productosSalud = ref([
        { id: 1, nombre: 'Vitamina C', precio: 15000, tipo: 'salud' },
        { id: 2, nombre: 'Mascarilla N95', precio: 2500, tipo: 'salud' },
        { id: 3, nombre: 'Alcohol Antiséptico', precio: 8000, tipo: 'salud' }
    ]);

    // Estado: Productos de Producción
    const productosProduccion = ref([
        { id: 4, nombre: 'Semillas de Tomate', precio: 5000, tipo: 'produccion' },
        { id: 5, nombre: 'Fertilizante Orgánico 1kg', precio: 20000, tipo: 'produccion' },
        { id: 6, nombre: 'Planta de Albahaca', precio: 12000, tipo: 'produccion' }
    ]);

    const carrito = ref([]);

    // Getters
    const totalPagar = computed(() => {
        return carrito.value.reduce((acc, item) => acc + item.precio, 0);
    });

    // Actions
    function agregarAlCarrito(producto) {
        carrito.value.push(producto);
    }

    function vaciarCarrito() {
        carrito.value = [];
    }

    return { productosSalud, productosProduccion, carrito, totalPagar, agregarAlCarrito, vaciarCarrito };
});