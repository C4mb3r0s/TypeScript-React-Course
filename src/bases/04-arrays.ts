// ============================================================
// LECCIÓN 04: Arrays Tipados y Operador Spread
// ============================================================

// Declaramos un array de números con tipado explícito 'number[]'.
// Esto le indica a TypeScript que este array SOLO puede contener números.
const myArray: number[] = [1, 2, 3, 4, 5, 6]

// ---- CLONAR ARRAYS CON SPREAD OPERATOR (...) ----
// El operador spread (...) "expande" los elementos de 'myArray'
// dentro de un nuevo array literal [].
// Esto crea una COPIA independiente del array original.
//
// NOTA: Para arrays de objetos se recomienda 'structuredClone()'
// porque el spread solo hace una copia superficial (shallow copy).
// Con números primitivos, el spread es suficiente.
const myArray2 = [...myArray]

// Si agregáramos a 'myArray' directamente, modificaríamos el original.
// Al usar la copia 'myArray2', el array original queda intacto.
// myArray.push(10)
// myArray.push(11)

// Agregamos el número 7 SOLO a 'myArray2', no al original
myArray2.push(7)

// En la consola veremos que 'myArray' tiene 6 elementos
// y 'myArray2' tiene 7 elementos. Son arrays independientes.
console.log({ myArray, myArray2 })

// ---- ITERAR UN ARRAY CON for...of ----
// 'for...of' itera directamente sobre los valores del array (no los índices).
// Es más legible que un for clásico cuando solo necesitas el valor.
// for (const myNumber of myArray) {
//   console.log(myNumber + 10)
// }
