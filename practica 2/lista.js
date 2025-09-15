// Ejercicio 2: Estadísticas de una lista de números
// Solicita al usuario que ingrese una serie de números enteros separados por espacios.
// • Convierte los valores a números usando Number.
// • Obtén el número mayor y el menor utilizando Math.max y Math.min.
// • Calcula el promedio y muéstralo con toPrecision(3).
// • Muestra los resultados en la consola.


// Ejercicio 2: Estadísticas de una lista de números

// Simulando entrada del usuario (en navegador sería con prompt)
let entrada = "10 20 30 40 50";  

// Convertir la cadena a un arreglo de números
let numeros = entrada.split(" ").map(num => Number(num));

// Calcular máximo y mínimo
let mayor = Math.max(...numeros);
let menor = Math.min(...numeros);

// Calcular promedio
let suma = numeros.reduce((acc, val) => acc + val, 0);
let promedio = suma / numeros.length;

// Mostrar resultados
console.log(`Números ingresados: ${numeros.join(", ")}`);
console.log(`Número mayor: ${mayor}`);
console.log(`Número menor: ${menor}`);
console.log(`Promedio: ${promedio.toPrecision(3)}`);

