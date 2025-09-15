// Ejercicio 3: Lista de Tareas
// Implementar un sistema de tareas pendientes con:
// • Array de tareas (objetos con título, descripción, completada)
// • Método para marcar como completada
// • Método para listar tareas pendientes y completadas



// Ejercicio 3: Lista de Tareas

// Array de tareas (cada tarea es un objeto)
let tareas = [
  { titulo: "Comprar leche", descripcion: "Ir al supermercado y comprar leche", completada: false },
  { titulo: "Estudiar JS", descripcion: "Repasar funciones y arrays", completada: false },
  { titulo: "Llamar a mamá", descripcion: "Preguntar cómo está", completada: true }
];

// Método para marcar una tarea como completada
function marcarCompletada(titulo) {
  let tarea = tareas.find(t => t.titulo === titulo);
  if (tarea) {
    tarea.completada = true;
    console.log(`✅ La tarea "${titulo}" ha sido marcada como completada.`);
  } else {
    console.log(`❌ No se encontró la tarea con título "${titulo}".`);
  }
}

// Método para listar tareas
function listarTareas() {
  console.log("📋 Tareas pendientes:");
  tareas.filter(t => !t.completada).forEach(t => {
    console.log(`- ${t.titulo}: ${t.descripcion}`);
  });

  console.log("✅ Tareas completadas:");
  tareas.filter(t => t.completada).forEach(t => {
    console.log(`- ${t.titulo}: ${t.descripcion}`);
  });
}

// Pruebas
listarTareas();
marcarCompletada("Comprar leche");
listarTareas();
