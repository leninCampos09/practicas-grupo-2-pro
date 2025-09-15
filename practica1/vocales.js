// Contador de vocales: función que recibe una cadena y devuelve
// el número de vocales y cuáles aparecen.

function contarVocales(cadena) {
  const vocales = 'aeiou';
  let contador = 0;
  let encontradas = [];

  for (let i = 0; i < cadena.length; i++) {
    let letra = cadena[i].toLowerCase();
    if (vocales.includes(letra)) {
      contador++;
      encontradas.push(letra);
    }
  }

  return {
    palabra: cadena,
    total: contador,
    vocales: encontradas
  };
}

// Pruebas con console.log
function mostrarResultado(resultado) {
  console.log(
    `La palabra '${resultado.palabra}' tiene ${resultado.total} vocales: ${resultado.vocales.join(", ")}`
  );
}

mostrarResultado(contarVocales("Hola"));
mostrarResultado(contarVocales("Javascript"));
mostrarResultado(contarVocales("OpenAI"));
mostrarResultado(contarVocales("BCDFG"));
mostrarResultado(contarVocales("Universidad"));
