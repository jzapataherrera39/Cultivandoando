import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

// --- IMPORTACIÓN DE IMÁGENES ---
// Asegúrate de que estos archivos existan en "frontend/src/assets/bienestar/"
// Si tus archivos tienen otro nombre o extensión (.png, .webp), cámbialo aquí.

import imgAceite from '../assets/bienestar/aceite.jpeg'; 
import imgContornoNoche from '../assets/bienestar/contornonoche.jpeg';
import imgJabon from '../assets/bienestar/jabon.jpeg';
import imgAceiteEstres from '../assets/bienestar/aceiteestres.jpeg';
import imgContornoDia from '../assets/bienestar/contornodia.jpeg';
import imgSerum from '../assets/bienestar/serum.jpeg';

// Imágenes de otras categorías (opcional, usa placeholders si no las tienes aún)
import imgTomate from '../assets/Cultivando.png'; // Placeholder ejemplo

export const useCartStore = defineStore('cart', () => {
    
    // Estado: Productos de Bienestar (Salud) con IMÁGENES
    const productosSalud = ref([
        { 
            id: 1, 
            nombre: 'Aceite Corporal para masajes', 
            precio: 55000, 
            tipo: 'salud', 
            imagen: imgAceite 
        },
        { 
            id: 2, 
            nombre: 'Contorno de ojos noche', 
            precio: 65000, 
            tipo: 'salud', 
            imagen: imgContornoNoche 
        },
        { 
            id: 3, 
            nombre: 'Jabon de arometarepia y exfoliacion', 
            precio: 25000, 
            tipo: 'salud', 
            imagen: imgJabon 
        },
        { 
            id: 4, 
            nombre: 'Aceites esenciales puntos de estrés', 
            precio: 50000, 
            tipo: 'salud', 
            imagen: imgAceiteEstres 
        },
        { 
            id: 5, 
            nombre: 'Contorno de ojos día', 
            precio: 65000, 
            tipo: 'salud', 
            imagen: imgContornoDia 
        },
        { 
            id: 6, 
            nombre: 'Serum anti edad', 
            precio: 65000, 
            tipo: 'salud', 
            imagen: imgSerum 
        }
    ]);

    // Estado: Productos de Producción
    const productosProduccion = ref([
        { id: 4, nombre: 'Semillas de Tomate', precio: 5000, tipo: 'produccion', imagen: imgTomate },
        { id: 5, nombre: 'Fertilizante Orgánico 1kg', precio: 20000, tipo: 'produccion', imagen: imgTomate },
        { id: 6, nombre: 'Planta de Albahaca', precio: 12000, tipo: 'produccion', imagen: imgTomate }
    ]);

    // Estado: Productos Terapéuticos
    const productosTerapeuticos = ref([
        { id: 7, nombre: 'Aceite Esencial Lavanda', precio: 18000, tipo: 'terapeutica', imagen: imgTomate },
        { id: 8, nombre: 'Té de Manzanilla', precio: 4500, tipo: 'terapeutica', imagen: imgTomate },
        { id: 9, nombre: 'Pomada de Caléndula', precio: 12000, tipo: 'terapeutica', imagen: imgTomate }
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

    return { 
        productosSalud, 
        productosProduccion, 
        productosTerapeuticos, 
        carrito, 
        totalPagar, 
        agregarAlCarrito, 
        vaciarCarrito 
    };
});