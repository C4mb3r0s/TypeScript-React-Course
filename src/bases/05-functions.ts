// Para tipar el valor de retorno de una función, se coloca el tipo después de los paréntesis de los parámetros, usando dos puntos (:)
// Ejemplo: function suma(a: number, b: number): number { ... }
// Así le indicás a TypeScript qué tipo de dato debe devolver la función
function greet(name: string): string {
  return `Hola ${name}`
}

// Simplificacion de funciones, cuando solo tiene que retornar un mensaje
// No es necesario decirle a la funcion que retornne un tipo string
const greet2 = (name: string) => `Hola ${name}`


const message = greet('Goku')
const message2 = greet2('Vegeta')

console.log(message, message2)

function getUser() {
  return {
    uid: '28738-34',
    username: 'Farlopa'
  }
}

// Interface para el retorno del objeto
interface User {
  uid: string
  username: string
}

// Return implicito con () y dentro colocar las llaves el objeto
const getUser2 = (): User => ({
  uid: '237-4382',
  username: 'Farlopa2'
})

const user = getUser()
const user2 = getUser2()

console.log(user, user2)

const numbers: number[] = [1, 2, 3, 4, 5]

// numbers.forEach(function (num) {
//   console.log({ num })
// })

// Motrar los números sin parentesis en el parametro
// numbers.forEach(num => { console.log({ num }) })

// Enviar a imprimir todo el arreglo
// numbers.forEach(console.log)

numbers.forEach((num, index, arr) => {
  console.log(num, index, arr)
})
