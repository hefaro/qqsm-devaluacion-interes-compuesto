// banco_preguntas.js - Tema: Interés Compuesto y Devaluación
const bancoDePreguntas = [
    // CONCEPTOS BÁSICOS
    { pregunta: "¿Qué significa la variable 'Va' en las fórmulas financieras?", opciones: ["A. Valor Acumulado", "B. Valor Actual", "C. Variable Aleatoria", "D. Ventaja Anual"], respuestaCorrecta: "B. Valor Actual" },
    { pregunta: "En el interés compuesto, ¿qué sucede con los intereses de cada periodo?", opciones: ["A. Se pierden", "B. Se retiran", "C. Se suman al capital inicial", "D. Se mantienen fijos"], respuestaCorrecta: "C. Se suman al capital inicial" },
    { pregunta: "¿Cuál es la principal diferencia entre Interés Simple y Compuesto?", opciones: ["A. El Simple usa potencias", "B. El Compuesto genera intereses sobre intereses", "C. El Simple es para periodos largos", "D. No hay diferencia"], respuestaCorrecta: "B. El Compuesto genera intereses sobre intereses" },
    { pregunta: "Si un objeto pierde valor con el tiempo, estamos hablando de:", opciones: ["A. Capitalización", "B. Rentabilidad", "C. Devaluación", "D. Logaritmo"], respuestaCorrecta: "C. Devaluación" },
    { pregunta: "¿Cómo se debe expresar una tasa del 15% en las fórmulas?", opciones: ["A. 15", "B. 1.5", "C. 0.15", "D. 0.015"], respuestaCorrecta: "C. 0.15" },

    // FÓRMULAS (IDENTIFICACIÓN)
    { pregunta: "¿Cuál es la fórmula para calcular el Valor Futuro (Vf)?", opciones: ["A. Vf = Va * (1 + r) * n", "B. Vf = Va * (1 + r)^n", "C. Vf = Va / (1 + r)^n", "D. Vf = Va * r^n"], respuestaCorrecta: "B. Vf = Va * (1 + r)^n" },
    { pregunta: "Para calcular el tiempo 'n' en una meta financiera, ¿qué operación es necesaria?", opciones: ["A. Raíz cuadrada", "B. Multiplicación simple", "C. Logaritmos", "D. División por cero"], respuestaCorrecta: "C. Logaritmos" },
    { pregunta: "En la fórmula de devaluación, el factor de paréntesis es:", opciones: ["A. (1 + r)", "B. (1 * r)", "C. (1 - r)", "D. (r - 1)"], respuestaCorrecta: "C. (1 - r)" },

    // CÁLCULOS DE INTERÉS (POTENCIACIÓN) - REQUIERE CALCULADORA
    { pregunta: "Inviertes $100.000 al 10% anual. ¿Cuánto tendrás en 2 años?", opciones: ["A. $110.000", "B. $120.000", "C. $121.000", "D. $133.100"], respuestaCorrecta: "C. $121.000" },
    { pregunta: "Si ahorras $50.000 al 5% anual, ¿cuál es el Vf en 3 años?", opciones: ["A. $57.881", "B. $52.500", "C. $60.000", "D. $55.000"], respuestaCorrecta: "A. $57.881" },
    { pregunta: "Un capital de $200.000 al 12% anual por 2 años se convierte en:", opciones: ["A. $248.000", "B. $250.880", "C. $224.000", "D. $260.000"], respuestaCorrecta: "B. $250.880" },

    // CÁLCULOS DE DEVALUACIÓN (POTENCIACIÓN)
    { pregunta: "Un celular de $1.000.000 se devalúa 20% anual. ¿Vale en 2 años?", opciones: ["A. $800.000", "B. $600.000", "C. $640.000", "D. $720.000"], respuestaCorrecta: "C. $640.000" },
    { pregunta: "Una PC de $2.000.000 con devaluación del 10% anual, en 3 años vale:", opciones: ["A. $1.400.000", "B. $1.458.000", "C. $1.500.000", "D. $1.700.000"], respuestaCorrecta: "B. $1.458.000" },

    // RETOS DE LOGARITMOS (TIEMPO 'n')
    { pregunta: "Si quieres duplicar tu dinero al 10% anual, el tiempo 'n' es:", opciones: ["A. n = log(2) / log(1.1)", "B. n = log(1.1) / log(2)", "C. n = 2 / 0.1", "D. n = log(10) / log(2)"], respuestaCorrecta: "A. n = log(2) / log(1.1)" },
    { pregunta: "Para que $50.000 lleguen a $100.000 al 15% anual, tardas aprox:", opciones: ["A. 2.5 años", "B. 4.96 años", "C. 7.2 años", "D. 10 años"], respuestaCorrecta: "B. 4.96 años" },
    { pregunta: "¿En cuánto tiempo un objeto de $100 valdrá $50 si se devalúa al 10%?", opciones: ["A. 5 años", "B. 6.57 años", "C. 7.27 años", "D. 4.35 años"], respuestaCorrecta: "B. 6.57 años" },

    // ANÁLISIS Y COMPARACIÓN
    { pregunta: "¿Qué es más rentable: 10% anual simple o 8% anual compuesto en 5 años?", opciones: ["A. 10% Simple", "B. 8% Compuesto", "C. Son iguales", "D. Depende del clima"], respuestaCorrecta: "A. 10% Simple" }, // (Simple: 1.5 vs Compuesto: 1.46)
    { pregunta: "La frase 'La octava maravilla del mundo' de Einstein refiere a:", opciones: ["A. La Devaluación", "B. Los Logaritmos", "C. El Interés Compuesto", "D. La Inflación"], respuestaCorrecta: "C. El Interés Compuesto" },
    { pregunta: "Si r = 0, ¿qué sucede con el Valor Futuro?", opciones: ["A. Es igual al Valor Actual", "B. Se vuelve cero", "C. Es infinito", "D. Se duplica"], respuestaCorrecta: "A. Es igual al Valor Actual" },
    { pregunta: "¿Qué sucede con el tiempo 'n' si la tasa 'r' aumenta?", opciones: ["A. El tiempo aumenta", "B. El tiempo disminuye", "C. El tiempo no cambia", "D. La meta se aleja"], respuestaCorrecta: "B. El tiempo disminuye" }
];