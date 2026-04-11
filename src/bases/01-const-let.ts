// ============================================================
// LECCIÓN 01: const vs let y tipado básico en TypeScript
// ============================================================
// 'const' se usa para valores que NO van a cambiar (son constantes).
// TypeScript puede inferir el tipo, pero aquí se declara explícitamente
// con ': string' para mayor claridad.
const firstName: string = 'Eduardo'
const lastName: string = 'Camberos'

// El método .includes() verifica si el string contiene la letra 'C'.
// TypeScript infiere automáticamente que 'containsLatterC' es de tipo boolean.
const containsLatterC = lastName.includes('C')

// 'let' se usa para valores que SÍ pueden cambiar después de su declaración.
// Se declara con tipo explícito ': number'.
let diceNumber: number = 5

// Reasignamos el valor de 'diceNumber' (esto es válido porque se declaró con 'let').
// Si fuera 'const', TypeScript lanzaría un error de compilación.
diceNumber = 3

// Imprimimos todas las variables como un objeto para ver sus nombres y valores
// juntos en la consola. La sintaxis { variable } es shorthand de { variable: variable }.
console.log({ containsLatterC, diceNumber, firstName, lastName })
