// ============================================================
// LECCIÓN 05: Funciones, Tipos de Retorno y Callbacks
// ============================================================

// ---- TIPADO DEL VALOR DE RETORNO ----
// Para tipar el valor de retorno de una función, se coloca el tipo
// después de los paréntesis de los parámetros, usando dos puntos (:).
// Aquí la función recibe un 'string' y también devuelve un 'string'.
function greet(name: string): string {
  return `Hola ${name}`
}

// ---- ARROW FUNCTION CON RETORNO IMPLÍCITO ----
// Cuando una arrow function tiene una sola expresión, se puede omitir
// el 'return' y las llaves {}. El valor se retorna de forma implícita.
// TypeScript infiere el tipo de retorno como 'string' automáticamente.
const greet2 = (name: string) => `Hola ${name}`

// Llamamos ambas funciones con diferentes argumentos
const message = greet('Goku')
const message2 = greet2('Vegeta')

console.log(message, message2)

// ---- FUNCIÓN QUE RETORNA UN OBJETO ----
// TypeScript infiere el tipo de retorno analizando lo que se devuelve.
// En este caso infiere { uid: string, username: string }.
function getUser() {
  return {
    uid: '28738-34',
    username: 'Farlopa'
  }
}

// ---- INTERFAZ PARA TIPAR EL RETORNO ----
// Es buena práctica definir una interfaz para los objetos que retorna una función.
// Así el contrato es explícito y TypeScript puede validarlo.
interface User {
  uid: string
  username: string
}

// ---- ARROW FUNCTION CON RETORNO IMPLÍCITO DE OBJETO ----
// Para retornar un objeto de forma implícita en una arrow function,
// hay que envolver el objeto entre paréntesis (). De lo contrario,
// TypeScript interpretaría las llaves {} como el cuerpo de la función.
// Se declara ': User' para indicar el tipo de retorno esperado.
const getUser2 = (): User => ({
  uid: '237-4382',
  username: 'Farlopa2'
})

const user = getUser()
const user2 = getUser2()

console.log(user, user2)

// Array de números para demostrar el uso de forEach
const numbers: number[] = [1, 2, 3, 4, 5]

// ---- DISTINTAS FORMAS DE USAR forEach ----

// Forma 1: usando la palabra clave 'function' (más verbosa)
// numbers.forEach(function (num) {
//   console.log({ num })
// })

// Forma 2: arrow function con un parámetro (sin paréntesis necesarios)
// numbers.forEach(num => { console.log({ num }) })

// Forma 3: pasar directamente console.log como callback (muy conciso)
// Imprime: valor, índice, array completo
// numbers.forEach(console.log)

// Forma 4 (usada aquí): arrow function con los 3 parámetros disponibles del callback:
// - num: el valor del elemento actual
// - index: su posición en el array
// - arr: referencia al array completo
numbers.forEach((num, index, arr) => {
  console.log(num, index, arr)
})
