// Ejercicio 1: Registro de Empleados
// • Crea un programa que permita:
// • Registrar empleados con: nombre, edad, departamento y salario
// • Mostrar todos los empleados
// • Buscar empleado por nombre
// • Calcular salario promedio

// Ejercicio: Registro de Empleados usando Objetos y Arrays

// Array para almacenar los empleados
let empleados = [];

// Función para registrar un empleado
function registrarEmpleado(nombre, edad, departamento, salario) {
  // Crear un objeto empleado
  let empleado = {
    nombre: nombre,
    edad: edad,
    departamento: departamento,
    salario: salario,
    // Método para mostrar info del empleado
    mostrarInfo: function() {
      return `${this.nombre} - Edad: ${this.edad}, Departamento: ${this.departamento}, Salario: $${this.salario}`;
    }
  };
  empleados.push(empleado);
  console.log(`✅ Empleado "${nombre}" registrado correctamente.`);
}
console.log(empleados);


// Función para mostrar todos los empleados
function mostrarEmpleados() {
  console.log("📋 Lista de empleados:");
  empleados.forEach((empleado, index) => {
    console.log(`${index + 1}. ${empleado.mostrarInfo()}`);
  });
}

// Función para buscar empleado por nombre
function buscarEmpleado(nombre) {
  let encontrado = empleados.find(emp => emp.nombre.toLowerCase() === nombre.toLowerCase());
  if (encontrado) {
    console.log(`🔍 Empleado encontrado: ${encontrado.mostrarInfo()}`);
  } else {
    console.log(`❌ No se encontró empleado con el nombre "${nombre}".`);
  }
}

// Función para calcular salario promedio
function salarioPromedio() {
  if (empleados.length === 0) {
    console.log("⚠️ No hay empleados registrados.");
    return;
  }
  let suma = empleados.reduce((acc, emp) => acc + emp.salario, 0);
  let promedio = suma / empleados.length;
  console.log(`💰 Salario promedio: $${promedio.toFixed(2)}`);
}

// --- Pruebas ---
registrarEmpleado("Juan", 30, "Ventas", 500);
registrarEmpleado("Ana", 25, "Marketing", 600);
registrarEmpleado("Luis", 40, "IT", 800);

mostrarEmpleados();
buscarEmpleado("Ana");
salarioPromedio();
