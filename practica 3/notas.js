// Ejercicio 2: Registro de Calificaciones
// Crear un sistema que maneje:
// • Array de materias con sus calificaciones
// • Método para calcular promedio
// • Método para determinar estado académico (aprobado/reprobado)

const registroCalificaciones = {
  materias: [
    { nombre: "Matemáticas", calificacion: 85 },
    { nombre: "Historia", calificacion: 78 },
    { nombre: "Ciencias", calificacion: 92 }
  ],
  calcularPromedio: function() {
    let suma = this.materias.reduce((acc, materia) => acc + materia.calificacion, 0);
    return suma / this.materias.length;
  },
  determinarEstado: function() {
    let promedio = this.calcularPromedio();
    return promedio >= 60 ? "Aprobado" : "Reprobado";
  }
};

console.log("Registro de Calificaciones:");
console.log("Materias:");
registroCalificaciones.materias.forEach(materia => {
  console.log(`- ${materia.nombre}: ${materia.calificacion}`);
});
console.log("Promedio:", registroCalificaciones.calcularPromedio());
console.log("Estado:", registroCalificaciones.determinarEstado());

// Accediendo a datos específicos
console.log("Materia específica:");
let materiaEspecifica = registroCalificaciones.materias.find(m => m.nombre === "Matemáticas");
if (materiaEspecifica) {
  console.log(`- ${materiaEspecifica.nombre}: ${materiaEspecifica.calificacion}`);
}
console.log("Materia específica:");
let materiaEspecifica2 = registroCalificaciones.materias.find(m => m.nombre === "Historia");
if (materiaEspecifica2) {
  console.log(`- ${materiaEspecifica2.nombre}: ${materiaEspecifica2.calificacion}`);
}
console.log("Materia específica:");
let materiaEspecifica3 = registroCalificaciones.materias.find(m => m.nombre === "Ciencias");
if (materiaEspecifica3) {
  console.log(`- ${materiaEspecifica3.nombre}: ${materiaEspecifica3.calificacion}`);
}
// Accediendo a datos específicos
console.log("Materia específica:");
