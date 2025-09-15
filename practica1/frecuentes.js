// Palabra más frecuente: dada una frase, devolver la palabra que aparece
// más veces (ignorar mayúsculas y signos). Si hay empate, devolver
// cualquiera.


// Palabra más frecuente: devolver la que aparece más veces

function palabraMasFrecuente(frase) {
  // Normalizar: minúsculas, quitar signos, separar por espacios
  const palabras = frase
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // quitar signos
    .split(/\s+/);

  const conteo = {};
  let maxPalabra = "";
  let maxFrecuencia = 0;

  for (let palabra of palabras) {
    conteo[palabra] = (conteo[palabra] || 0) + 1;

    if (conteo[palabra] > maxFrecuencia) {
      maxFrecuencia = conteo[palabra];
      maxPalabra = palabra;
    }
  }

  return {
    palabra: maxPalabra,
    frecuencia: maxFrecuencia
  };
}

// Pruebas con console.log
let resultado1 = palabraMasFrecuente("Hola hola qué tal, hola amigo");
console.log(`En la frase: "Hola hola qué tal, hola amigo" → la palabra más frecuente es '${resultado1.palabra}' (aparece ${resultado1.frecuencia} veces)`);

let resultado2 = palabraMasFrecuente("El sol brilla, el sol calienta, el sol ilumina");
console.log(`En la frase: "El sol brilla, el sol calienta, el sol ilumina" → la palabra más frecuente es '${resultado2.palabra}' (aparece ${resultado2.frecuencia} veces)`);

let resultado3 = palabraMasFrecuente("Gato perro perro gato perro");
console.log(`En la frase: "Gato perro perro gato perro" → la palabra más frecuente es '${resultado3.palabra}' (aparece ${resultado3.frecuencia} veces)`);

let resultado4 = palabraMasFrecuente("Uno dos tres cuatro");
console.log(`En la frase: "Uno dos tres cuatro" → la palabra más frecuente es '${resultado4.palabra}' (aparece ${resultado4.frecuencia} veces)`);
