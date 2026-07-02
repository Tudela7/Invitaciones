// ============================================
// CONFIGURACIÓN INICIAL
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    
    // Iniciar cuenta regresiva
    iniciarCuentaRegresiva();
});

// ============================================
// ANIMACIÓN DEL SOBRE
// ============================================
function abrirSobre() {
    const sobre = document.querySelector('.sobre');
    const pantalla = document.getElementById('pantallaInicio');
    const contenido = document.getElementById('contenidoPrincipal');
    
    // Agregar clase para abrir el sobre
    sobre.classList.add('sobre-abierto');
    
    // Esperar a que termine la animación del sobre
    setTimeout(() => {
        // Ocultar pantalla de inicio
        pantalla.classList.add('oculto');
        
        // Mostrar contenido principal
        contenido.classList.remove('d-none');
        
        // Iniciar música automáticamente
        iniciarMusica();
        
        // Scroll suave hacia el inicio
        setTimeout(() => {
            document.getElementById('bienvenida').scrollIntoView({
                behavior: 'smooth'
            });
        }, 300);
    }, 800);
}

// ============================================
// MÚSICA
// ============================================
let audioContext = null;
let musicaActiva = false;

function iniciarMusica() {
    try {
        // Crear un contexto de audio simple
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Generar tonos suaves para simular música ambiental
        reproducirNotas();
        
        musicaActiva = true;
        document.getElementById('controlMusica').classList.remove('off');
    } catch (e) {
        console.log('Error al iniciar música:', e);
    }
}

function reproducirNotas() {
    if (!audioContext || audioContext.state === 'closed') return;
    
    const notas = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25];
    let indice = 0;
    
    function tocarSiguiente() {
        if (!musicaActiva || audioContext.state === 'closed') return;
        
        const oscilador = audioContext.createOscillator();
        const ganancia = audioContext.createGain();
        
        oscilador.connect(ganancia);
        ganancia.connect(audioContext.destination);
        
        oscilador.frequency.value = notas[indice % notas.length];
        oscilador.type = 'sine';
        
        ganancia.gain.setValueAtTime(0.05, audioContext.currentTime);
        ganancia.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.8);
        
        oscilador.start(audioContext.currentTime);
        oscilador.stop(audioContext.currentTime + 0.8);
        
        indice++;
        
        // Programar siguiente nota
        setTimeout(tocarSiguiente, 1000 + Math.random() * 500);
    }
    
    tocarSiguiente();
}

function toggleMusica() {
    const control = document.getElementById('controlMusica');
    musicaActiva = !musicaActiva;
    
    if (musicaActiva) {
        control.classList.remove('off');
        if (!audioContext || audioContext.state === 'closed') {
            iniciarMusica();
        } else {
            audioContext.resume();
        }
    } else {
        control.classList.add('off');
        if (audioContext && audioContext.state === 'running') {
            audioContext.suspend();
        }
    }
}

// ============================================
// CUENTA REGRESIVA
// ============================================
function iniciarCuentaRegresiva() {
    // Fecha de la boda: 18 de Julio de 2026
    const fechaBoda = new Date('July 18, 2026 18:00:00').getTime();
    
    function actualizarContador() {
        const ahora = new Date().getTime();
        const diferencia = fechaBoda - ahora;
        
        if (diferencia > 0) {
            const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);
            
            document.getElementById('dias').textContent = String(dias).padStart(2, '0');
            document.getElementById('horas').textContent = String(horas).padStart(2, '0');
            document.getElementById('minutos').textContent = String(minutos).padStart(2, '0');
            document.getElementById('segundos').textContent = String(segundos).padStart(2, '0');
        } else {
            // Si ya pasó la fecha
            document.getElementById('dias').textContent = '00';
            document.getElementById('horas').textContent = '00';
            document.getElementById('minutos').textContent = '00';
            document.getElementById('segundos').textContent = '00';
        }
    }
    
    // Actualizar cada segundo
    actualizarContador();
    setInterval(actualizarContador, 1000);
}

// ============================================
// EFECTO DE PÉTALOS (opcional)
// ============================================
function crearPetals() {
    const container = document.querySelector('.contenido-principal');
    if (!container) return;
    
    setInterval(() => {
        const petalo = document.createElement('i');
        petalo.className = 'fas fa-leaf petalo-flotante';
        petalo.style.left = Math.random() * 100 + '%';
        petalo.style.animationDuration = (8 + Math.random() * 6) + 's';
        petalo.style.fontSize = (15 + Math.random() * 20) + 'px';
        petalo.style.color = ['#c9a96e', '#5fb4b4', '#7fb5b5', '#f0ede8'][Math.floor(Math.random() * 4)];
        petalo.style.opacity = '0.3';
        petalo.style.position = 'fixed';
        petalo.style.top = '-30px';
        petalo.style.zIndex = '999';
        petalo.style.pointerEvents = 'none';
        
        container.appendChild(petalo);
        
        // Eliminar después de la animación
        setTimeout(() => {
            petalo.remove();
        }, 14000);
    }, 3000);
}

// Agregar estilo para los pétalos flotantes
const stylePetals = document.createElement('style');
stylePetals.textContent = `
    @keyframes caer-petalo {
        0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 0.3;
        }
        100% {
            transform: translateY(110vh) rotate(720deg) scale(0.5);
            opacity: 0;
        }
    }
    
    .petalo-flotante {
        animation: caer-petalo linear infinite;
    }
`;
document.head.appendChild(stylePetals);

// Activar pétalos después de abrir el sobre
setTimeout(() => {
    crearPetals();
}, 3000);