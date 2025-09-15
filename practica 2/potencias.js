// Ejercicio 3: Juego de potencias aleatorias
// Genera dos números aleatorios:
// • La base debe ser un número entre 2 y 10.
// Manejo de Estructura de Datos
// • El exponente debe ser un número entre 1 y 5.
// El programa debe pedir al usuario el resultado de la potencia.
// • Convierte la respuesta con parseInt.
// • Comprueba si es correcta comparando con Math.pow(base, exponente).
// • Si el usuario falla, muestra la respuesta correcta y la diferencia absoluta con
// Math.abs.


// Ejercicio 3: Juego de potencias aleatorias

import { createInterface } from 'readline';

let base = Math.floor(Math.random() * 9) + 2;   // entre 2 y 10
let exponente = Math.floor(Math.random() * 5) + 1; // entre 1 y 5
let resultadoCorrecto = Math.pow(base, exponente);

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(`¿Cuánto es ${base}^${exponente}?`);
rl.question('Tu respuesta: ', (respuestaUsuario) => {
  let respuesta = parseInt(respuestaUsuario);
  if (respuesta === resultadoCorrecto) {
    console.log("✅ ¡Correcto!");
  } else {
    let diferencia = Math.abs(resultadoCorrecto - respuesta);
    console.log(`❌ Incorrecto. La respuesta correcta es ${resultadoCorrecto}.`);
    console.log(`Te equivocaste por una diferencia de ${diferencia}.`);
  }
  rl.close();
});
