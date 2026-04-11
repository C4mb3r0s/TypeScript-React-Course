// ============================================================
// LECCIÓN 07: Desestructuración de Arrays y Tuplas
// ============================================================
// Muestra cómo extraer elementos específicos de arrays
// y cómo trabajar con tuplas retornadas por funciones.

// Array de nombres de personajes de Dragon Ball
const characterNames = ['Goku', 'Vegeta', 'Trunks']

// ---- DESESTRUCTURACIÓN CON OMISIÓN DE ELEMENTOS ----
// Las comas sin variable en la desestructuración "saltan" posiciones.
// Aquí saltamos el índice 0 ('Goku') y el índice 1 ('Vegeta'),
// y extraemos solo el índice 2 ('Trunks') en la variable 'p3'.
const [, , p3] = characterNames

console.log({ p3 }) // Resultado: { p3: 'Trunks' }

// ---- FUNCIONES QUE RETORNAN TUPLAS CON 'as const' ----
// Una tupla es un array con un número fijo de elementos donde cada posición
// tiene un tipo específico (a diferencia de un array normal donde todos
// los elementos tienen el mismo tipo).
//
// 'as const' le indica a TypeScript que infiera los tipos literales exactos
// de cada posición del array, en lugar de inferir el tipo general.
// Sin 'as const': inferido como (string | number)[]
// Con 'as const': inferido como readonly ['ABC', 123]  ← tupla correcta
const returnsArrayFn = () => {
  return [
    'ABC',
    123
  ] as const
}

// Desestructuramos la tupla retornada.
// 'letters' es de tipo 'ABC' (string literal) y 'numbers' es de tipo 123 (number literal).
const [letters, numbers] = returnsArrayFn()

// 'letters' es un string, así que se concatena como texto: 'ABC' + 100 = 'ABC100'
console.log(letters + 100)

// 'numbers' es un number, así que se suma matemáticamente: 123 + 100 = 223
console.log(numbers + 100)

// ---- SIMULACIÓN DEL PATRÓN useState DE REACT ----
// React usa este mismo patrón: retorna un array con el valor y
// una función para actualizarlo, usando 'as const' para que TypeScript
// infiera correctamente que el primer elemento es el valor y el
// segundo es la función (en lugar de un array genérico).
const useState = (value: string) => {
  return [
    value,                              // El valor actual del estado
    (newValue: string) => {             // La función para actualizar el estado
      console.log(newValue)
    }
  ] as const // Sin esto, TypeScript no sabría que la posición 1 siempre es la función
}

// Desestructuramos igual que en React: [valorActual, funcionActualizadora]
const [name, setName] = useState('Eduardo')

console.log(name)      // Imprime: 'Eduardo'
setName('Eduardo')     // Llama a la función actualizadora con el nuevo valor
