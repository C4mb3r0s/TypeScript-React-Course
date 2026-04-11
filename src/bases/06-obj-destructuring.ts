// ============================================================
// LECCIÓN 06: Desestructuración de Objetos
// ============================================================

// Objeto de ejemplo con tres propiedades
const person = {
  name: 'Tony',
  age: 45,
  key: 'Ironman'
}

// ---- FORMA LARGA (no recomendada) ----
// Acceder a cada propiedad del objeto de forma individual es repetitivo
// const name = person.name
// const age = person.age
// const key = person.key

// ---- DESESTRUCTURACIÓN CON RENOMBRADO ----
// La desestructuración permite extraer propiedades de un objeto en variables.
// Sintaxis: { propiedadOriginal: nuevoNombre } = objeto
// Aquí renombramos 'name' a 'ironmanName' y 'age' a 'ironmanAge'
// para evitar colisiones con otras variables del mismo archivo.
// La propiedad 'key' se extrae sin renombrar.
const { name: ironmanName, age: ironmanAge, key } = person

console.log({ ironmanName, ironmanAge, key })

// ---- DESESTRUCTURACIÓN EN PARÁMETROS DE FUNCIÓN ----
// La interfaz define la forma esperada del objeto que recibe la función.
// El '?' en 'rank' indica que esa propiedad es opcional.
interface Hero {
  name: string
  age: number
  key: string
  rank?: string
}

// En lugar de recibir un objeto 'hero' y luego acceder a 'hero.key', etc.,
// desestructuramos directamente en los parámetros de la función.
// Esto hace el código más limpio y legible.
const useContext = ({ key, name, age, rank }: Hero) => {
  return {
    keyName: key,
    user: {
      // Propiedad shorthand: cuando el nombre de la variable y el de la
      // propiedad son iguales, se puede escribir solo el nombre.
      // name: name  →  name
      // age: age    →  age
      name,
      age
    },
    rank: rank
  }
}

// ---- DESESTRUCTURACIÓN ANIDADA ----
// Desestructuramos el objeto retornado por 'useContext'.
// Para 'user', accedemos directamente a sus sub-propiedades 'name' y 'age'
// en la misma línea usando desestructuración anidada: user: { name, age }
const { keyName, user: { name, age }, rank } = useContext(person)

// Forma alternativa sin desestructuración (menos concisa):
// const context = useContext(person)

console.log({ rank, keyName, name, age })
