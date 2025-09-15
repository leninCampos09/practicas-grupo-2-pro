// Ejercicio 1: Perfil Personal
// Crear un objeto que represente tu perfil personal con:
// • Información básica (nombre, edad, carrera)
// • Dirección (objeto anidado)
// • Hobbies (array)
// • Redes sociales (objeto con diferentes plataformas)

const perfil = {
  informacionBasica: {
    nombre: "Juan Pérez",
    edad: 25,
    carrera: "Ingeniería de Sistemas"
  },
  direccion: {
    calle: "Av. Siempre Viva",
    numero: 742,
    ciudad: "Springfield"
  },
  hobbies: ["programar", "jugar videojuegos", "leer"],
  redesSociales: {
    facebook: "juan.perez",
    twitter: "@juanperez",
    instagram: "juanperez"
  }
};

console.log(perfil);
console.log("Nombre:", perfil.informacionBasica.nombre);
console.log("Edad:", perfil.informacionBasica.edad);
console.log("Carrera:", perfil.informacionBasica.carrera);
console.log("Dirección:", `${perfil.direccion.calle} ${perfil.direccion.numero}, ${perfil.direccion.ciudad}`);
console.log("Hobbies:", perfil.hobbies.join(", "));
console.log("Redes Sociales:", perfil.redesSociales);
// Accediendo a datos específicos
console.log("Facebook:", perfil.redesSociales.facebook);
console.log("Twitter:", perfil.redesSociales.twitter);
console.log("Instagram:", perfil.redesSociales.instagram);
