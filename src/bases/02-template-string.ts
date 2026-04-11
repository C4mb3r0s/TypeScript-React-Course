// ============================================================
// LECCIÓN 02: Template Strings (Literales de Plantilla)
// ============================================================
// Los template strings permiten incrustar variables y expresiones
// dentro de un string usando backticks (`) y la sintaxis ${}.
// Son una alternativa más legible a la concatenación con '+'.

// Declaración de variables de tipo string con tipado explícito.
// Nota: el apellido contiene una comilla simple, por eso se usa doble comilla
// para delimitar el string y evitar conflictos.
const firstName: string = 'Eduardo'
const lastName: string = "O'neal"

// Uso de template string:
// - `${firstName}` inserta el valor de la variable 'firstName'
// - `${lastName}` inserta el valor de 'lastName'
// - `${1 + 1}` evalúa la expresión matemática y la inserta como string ('2')
// TypeScript infiere que 'fullName' es de tipo string.
const fullName = `${firstName} ${lastName} ${1 + 1}`

// Resultado esperado en consola: "Eduardo O'neal 2"
console.log(fullName)
