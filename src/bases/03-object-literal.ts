// ============================================================
// LECCIÓN 03: Objetos Literales e Interfaces en TypeScript
// ============================================================

// ---- FORMA NO RECOMENDADA ----
// Definir una interfaz con el objeto anidado directamente dentro de ella.
// Es válido, pero dificulta reutilizar la forma del objeto 'address'
// en otros lugares del código.
// interface Person {
//   firstName: String
//   lastName: String
//   age: Number
//   // El '?' indica que la propiedad es opcional (puede o no existir)
//   address?: {
//     zipCode: Number
//     city: String
//   }
// }

// ---- FORMA RECOMENDADA ----
// Separar cada objeto anidado en su propia interfaz.
// Esto permite reutilizar 'Address' en otras interfaces o funciones,
// y hace el código más legible y mantenible.

// Interfaz principal que describe la forma de un objeto 'Person'
interface Person {
  firstName: string
  lastName: string
  age: number
  // Se referencia la interfaz 'Address' como tipo de la propiedad
  // Esto trata la dirección como un objeto independiente y reutilizable
  address: Address
}

// Interfaz separada que describe la forma de un objeto 'Address'
interface Address {
  zipCode: number
  city: string
}

// Creamos un objeto que cumple con la interfaz 'Person'.
// TypeScript verificará que todas las propiedades existan y tengan el tipo correcto.
const ironman: Person = {
  firstName: 'Tony',
  lastName: 'Stark',
  age: 45,
  address: {
    zipCode: 937490,
    city: 'New York'
  }
}

console.log(ironman)

// ---- CLONAR OBJETOS CORRECTAMENTE ----
// PROBLEMA: Si asignamos un objeto con '=', ambas variables apuntan
// al mismo espacio en memoria. Modificar uno modifica el otro.
//
// SOLUCIÓN: Usar 'structuredClone()' para crear una copia profunda (deep clone)
// del objeto, incluyendo todas sus propiedades anidadas.
//
// const spiderman = structuredClone(ironman)
//
// Ahora 'spiderman' es un objeto completamente independiente de 'ironman'
// spiderman.name = 'Peter'
// spiderman.lastName = 'Parker'
// spiderman.age = 50
// spiderman.address.city = 'San José'
//
// Modificar 'spiderman' NO afecta a 'ironman'
// console.log(ironman, spiderman)
