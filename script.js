// 1. Banco de Preguntas sobre Factorización (Cargado desde preguntas.js)

// 2. Variables de Estado del Juego y Comunicación
let preguntas = []; 
let preguntaActualIndex = 0;
let juegoActivo = false;
const comodinesUsados = {
    '5050': false,
    'llamada': false,
    'publico': false
};

// Variables del Temporizador
const TIEMPO_LIMITE = 45; 
let timerInterval = null; 
let tiempoRestante = TIEMPO_LIMITE;

// Variables para Comunicación/Guardado
let tiempoInicio; 
let jugadorSeleccionado = null;
let grupoSeleccionado = null;
let apiUrlActual = null; 
let dineroGanado = 0; 

// 3. Referencias del DOM
const seleccionContenedor = document.getElementById('seleccion-jugador-contenedor');
const groupSelect = document.getElementById('group-select');
const playerSelect = document.getElementById('player-select');
const iniciarJuegoBoton = document.getElementById('iniciar-juego-btn-seleccion');
const gameContenedor = document.querySelector('.contenedor-juego'); 
const preguntaTexto = document.getElementById('pregunta-texto');
const opciones = Array.from(document.getElementsByClassName('opcion'));
const marcadorLista = document.getElementById('marcador-lista');
const comodin5050Boton = document.getElementById('comodin-5050');
const statusElement = document.getElementById('status-mensaje'); 
const gameStatusElement = document.getElementById('game-status-mensaje'); 
const timerDisplay = document.getElementById('timer-display'); 
const timerContenedor = document.getElementById('timer-contenedor'); 

// --- Sonidos ---
const audioInicio = new Audio('recursos/inicio_juego.mp3');
const audioRespuestaCorrecta = new Audio('recursos/respuesta_correcta.mp3');
const audioRespuestaIncorrecta = new Audio('recursos/respuesta_incorrecta.mp3');
const audioVictoria = new Audio('recursos/victoria_final.mp3');
const audioComodin5050 = new Audio('recursos/comodin_5050.mp3');

// --- 4. Funciones de Comunicación y Lógica de Inicio ---

function seleccionarPreguntasAlAzar(banco, cantidad) {
    const mezclado = [...banco];
    for (let i = mezclado.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [mezclado[i], mezclado[j]] = [mezclado[j], mezclado[i]];
    }
    const seleccionadas = mezclado.slice(0, cantidad);
    return seleccionadas.map((pregunta, index) => {
        return {
            ...pregunta,
            nivel: index + 1,
            premio: (index + 1) * 1000 
        };
    });
}

async function cargarEstudiantes(grupo) {
    statusElement.textContent = `Cargando estudiantes del grupo ${grupo}...`;
    playerSelect.disabled = true;

    try {
        const resultado = await GoogleSheet.obtenerNombres(grupo);
        let nombres = [];
        let url = null;

        if (Array.isArray(resultado) && resultado.length === 2 && Array.isArray(resultado[0])) {
            nombres = resultado[0];
            url = resultado[1];
        } else {
            console.error("Formato de respuesta inesperado:", resultado);
            statusElement.textContent = "Error de formato en los datos.";
            return;
        }

        apiUrlActual = url;
        playerSelect.innerHTML = '<option value="">Selecciona un jugador</option>';
        playerSelect.disabled = false;
        iniciarJuegoBoton.disabled = true;
        statusElement.textContent = '';

        if (nombres && nombres.length > 0) {
            nombres.forEach(nombre => {
                const option = document.createElement('option');
                option.value = nombre;
                option.textContent = nombre;
                playerSelect.appendChild(option);
            });
            statusElement.textContent = `Estudiantes del grupo ${grupo} listos.`;
        } else {
            playerSelect.innerHTML = '<option value="">No se pudieron cargar</option>';
            statusElement.textContent = `Error: No se encontraron nombres.`;
        }
    } catch (error) {
        console.error("Error crítico al cargar:", error);
        statusElement.textContent = "Ocurrió un error al intentar cargar la lista.";
    }
}

function iniciarJuego() {
    jugadorSeleccionado = playerSelect.value;
    if (!jugadorSeleccionado) {
        alert("Por favor, selecciona un jugador para empezar.");
        return;
    }

    preguntas = seleccionarPreguntasAlAzar(bancoDePreguntas, 10);
    seleccionContenedor.style.display = 'none';
    gameContenedor.style.display = 'flex';
    tiempoInicio = new Date();
    juegoActivo = true;
    preguntaActualIndex = 0;
    dineroGanado = 0;

    gameStatusElement.textContent = ''; 
    timerDisplay.textContent = TIEMPO_LIMITE; 
    timerContenedor.classList.remove('advertencia'); 

    Object.keys(comodinesUsados).forEach(key => comodinesUsados[key] = false);
    document.querySelectorAll('.comodin').forEach(btn => btn.disabled = false);

    cargarPregunta();
    actualizarMarcador();
}

async function finalizarJuego(razon) {
    if (timerInterval) clearInterval(timerInterval);
    timerContenedor.classList.remove('advertencia');
    juegoActivo = false;
    const tiempoFin = new Date();
    const tiempoTranscurrido = Math.round((tiempoFin - tiempoInicio) / 1000); 

    let puntajeFinal = dineroGanado; 
    let mensajeFinal = "";

    audioInicio.pause();
    audioInicio.currentTime = 0;

    if (razon === 'victoria') {
        puntajeFinal = preguntas[preguntas.length - 1].premio;
        mensajeFinal = `¡VICTORIA! ¡${jugadorSeleccionado} ha ganado $${puntajeFinal.toLocaleString()}!`;
        audioVictoria.play();
    } else if (razon === 'perdida_tiempo') { 
        mensajeFinal = `¡Tiempo Agotado! ${jugadorSeleccionado} se lleva $${puntajeFinal.toLocaleString()}.`;
        audioRespuestaIncorrecta.play(); 
    } else {
        mensajeFinal = `Juego Terminado. ${jugadorSeleccionado} se lleva $${puntajeFinal.toLocaleString()}.`;
    }

    opciones.forEach(btn => btn.disabled = true);
    document.querySelectorAll('.comodin').forEach(btn => btn.disabled = true);
    preguntaTexto.innerHTML = `<h2>${mensajeFinal}</h2><p>Tiempo total empleado: **${tiempoTranscurrido} segundos**.</p>`;

    // --- OBJETO ACTUALIZADO PARA COMPATIBILIDAD CON COM5A ---
    //***********************************************************************
    const notaFinal = (puntajeFinal / 2000).toFixed(1);
    const datosJuego = {
        nombre: jugadorSeleccionado,
        grupo: grupoSeleccionado, // Añadido para el script unificado
        puntaje: notaFinal,
        tiempoJuego: tiempoTranscurrido,
        timestamp: new Date().toLocaleString('es-CO'),
        juego: "QQSM devaluacion"
    };
    //***********************************************************************

    gameStatusElement.textContent = "Guardando resultado...";
    const resultado = await GoogleSheet.guardarResultado(apiUrlActual, datosJuego);

    if (resultado.status === "success") {
        gameStatusElement.textContent = `¡Guardado! Resultado registrado en el grupo ${grupoSeleccionado}.`;
    } else {
        gameStatusElement.textContent = `Error al guardar: ${resultado.message}`;
    }

    setTimeout(() => {
        gameContenedor.style.display = 'none';
        seleccionContenedor.style.display = 'block';
        preguntaTexto.textContent = "Haz clic en \"Iniciar Juego\" para comenzar.";
        groupSelect.value = "";
        playerSelect.innerHTML = '<option value="">Selecciona un grupo primero...</option>';
        iniciarJuegoBoton.disabled = true;
        statusElement.textContent = ''; 
    }, 8000);
}

// 5. Funciones auxiliares de UI (Sin cambios)
function cargarPregunta() {
    if (!juegoActivo || preguntaActualIndex >= preguntas.length) return;
    const preguntaData = preguntas[preguntaActualIndex];
    preguntaTexto.textContent = `${preguntaData.nivel}. ${preguntaData.pregunta}`;
    opciones.forEach((btn, index) => {
        btn.textContent = preguntaData.opciones[index];
        btn.disabled = false;
        btn.classList.remove('correcta', 'incorrecta');
    });
    actualizarMarcador();
    audioInicio.play();
    tiempoRestante = TIEMPO_LIMITE;
    timerDisplay.textContent = tiempoRestante;
    timerContenedor.classList.remove('advertencia');
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        tiempoRestante--;
        timerDisplay.textContent = tiempoRestante;
        if (tiempoRestante <= 10) timerContenedor.classList.add('advertencia');
        if (tiempoRestante <= 0) {
            clearInterval(timerInterval);
            juegoActivo = false; 
            finalizarJuego('perdida_tiempo'); 
        }
    }, 1000);
}

function actualizarMarcador() {
    marcadorLista.innerHTML = '';
    preguntas.slice().reverse().forEach((p, index) => {
        const li = document.createElement('li');
        li.textContent = `${p.nivel}. $${p.premio.toLocaleString()}`;
        const marcadorIndex = preguntas.length - 1 - index;
        if (marcadorIndex === preguntaActualIndex) li.classList.add('nivel-actual');
        if (marcadorIndex < preguntaActualIndex) li.classList.add('nivel-superado');
        marcadorLista.appendChild(li);
    });
    document.getElementById('premio-actual').textContent = `$${preguntas[preguntaActualIndex].premio.toLocaleString()}`;
}

async function comprobarRespuesta(opcionSeleccionada) {
    if (!juegoActivo) return;
    if (timerInterval) clearInterval(timerInterval);
    audioInicio.pause();
    audioInicio.currentTime = 0;
    juegoActivo = false; 
    opciones.forEach(btn => btn.disabled = true);
    const preguntaData = preguntas[preguntaActualIndex];
    if (opcionSeleccionada.textContent === preguntaData.respuestaCorrecta) {
        opcionSeleccionada.classList.add('correcta');
        dineroGanado = preguntaData.premio;
        audioRespuestaCorrecta.play();
        if (preguntaActualIndex === preguntas.length - 1) {
            setTimeout(() => finalizarJuego('victoria'), 2000);
            return;
        }
        preguntaActualIndex++;
        setTimeout(() => {
            juegoActivo = true;
            cargarPregunta();
        }, 2000);
    } else {
        opcionSeleccionada.classList.add('incorrecta');
        opciones.find(btn => btn.textContent === preguntaData.respuestaCorrecta).classList.add('correcta');
        audioRespuestaIncorrecta.play();
        setTimeout(() => finalizarJuego('perdida'), 3000);
    }
}

function usarComodin5050() {
    if (!juegoActivo || comodinesUsados['5050']) return;
    audioComodin5050.play();
    const preguntaData = preguntas[preguntaActualIndex];
    let indicesAExcluir = [opciones.indexOf(opciones.find(btn => btn.textContent === preguntaData.respuestaCorrecta))];
    let count = 0;
    while (count < 2) {
        let randomIndex = Math.floor(Math.random() * opciones.length);
        if (!indicesAExcluir.includes(randomIndex)) {
            opciones[randomIndex].disabled = true;
            opciones[randomIndex].textContent = `X: Opción Eliminada`;
            indicesAExcluir.push(randomIndex);
            count++;
        }
    }
    comodinesUsados['5050'] = true;
    comodin5050Boton.disabled = true;
}

groupSelect.addEventListener('change', (e) => {
    grupoSeleccionado = e.target.value;
    if (grupoSeleccionado) {
        cargarEstudiantes(grupoSeleccionado);
    } else {
        playerSelect.innerHTML = '<option value="">Selecciona un grupo primero...</option>';
        playerSelect.disabled = true;
        iniciarJuegoBoton.disabled = true;
    }
});

playerSelect.addEventListener('change', (e) => {
    iniciarJuegoBoton.disabled = !e.target.value;
});

iniciarJuegoBoton.addEventListener('click', iniciarJuego);
opciones.forEach(btn => btn.addEventListener('click', () => comprobarRespuesta(btn)));
comodin5050Boton.addEventListener('click', usarComodin5050);