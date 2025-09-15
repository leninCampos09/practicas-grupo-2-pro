// Ejercicio 1: Conversión y suma de precios
// El programa debe pedir al usuario que ingrese tres precios en formato de texto (ejemplo:
// "12.5", "20.99", "30").
// • Convierte cada valor a número usando parseFloat.
// • Calcula la suma total.
// • Muestra el resultado con exactamente dos decimales utilizando toFixed(2).
// Ejercicio 1: Conversión y suma de precios
import { createInterface } from 'readline';

const rl = createInterface({
	input: process.stdin,
	output: process.stdout
});

let precios = [];

function pedirPrecio(numero) {
	rl.question(`Ingresa el precio ${numero}: `, (input) => {
		precios.push(parseFloat(input));
		if (precios.length < 3) {
			pedirPrecio(precios.length + 1);
		} else {
			const suma = precios.reduce((acc, val) => acc + val, 0);
			console.log(`La suma total es: ${suma.toFixed(2)}`);
			rl.close();
		}
	});
}

pedirPrecio(1);


