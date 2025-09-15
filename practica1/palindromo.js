// 1. Palíndromo (string): Crear una función que reciba una palabra o frase y
// devuelva true si es palíndromo (ignorar espacios, signos de puntuación y
// mayúsculas), false en caso contrario. Hint: replace(/[^a-z0-9]/gi, '')
// para filtrar caracteres.


function esPalindromo(texto) {
  const textoFiltrado = texto.replace(/[^a-z0-9]/gi, '').toLowerCase();
  const textoReverso = textoFiltrado.split('').reverse().join('');
  return textoFiltrado === textoReverso;
}
console.log(esPalindromo("Anita lava la tina")); // true
console.log(esPalindromo("Hola mundo")); // false
console.log(esPalindromo("Amo la pacífica paloma")); // true
console.log(esPalindromo("No 'x' in Nixon")); // true
console.log(esPalindromo("12321")); // true
console.log(esPalindromo("12345")); // false

