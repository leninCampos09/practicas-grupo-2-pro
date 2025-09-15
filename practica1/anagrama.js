// Anagrama simple: dada una palabraA y palabraB, comprobar si son
// anagramas (mismas letras, distinto orden). Hint: normalizar y ordenar
// caracteres.

// Anagrama simple: comprobar si palabraA y palabraB son anagramas

function sonAnagramas(palabraA, palabraB) {
  // Normalizar: quitar espacios, pasar a minúsculas y ordenar
  const normalizar = str => 
    str.toLowerCase().replace(/\s+/g, '').split('').sort().join('');

  return normalizar(palabraA) === normalizar(palabraB);
}

// Pruebas con console.log
console.log(`"roma" y "amor" son anagramas? -> ${sonAnagramas("roma", "amor")}`);
console.log(`"listen" y "silent" son anagramas? -> ${sonAnagramas("listen", "silent")}`);
console.log(`"hola" y "halo" son anagramas? -> ${sonAnagramas("hola", "halo")}`);
console.log(`"perro" y "gato" son anagramas? -> ${sonAnagramas("perro", "gato")}`);

