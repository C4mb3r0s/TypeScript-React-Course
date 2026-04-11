// Importamos los estilos globales de la aplicación
import './style.css'

// ============================================================
// PUNTO DE ENTRADA DEL PROYECTO
// ============================================================
// Cada línea de abajo importa una lección distinta.
// Para activar una lección, descomenta su import y comenta
// el resto. Solo debe haber una lección activa a la vez,
// ya que cada una ejecuta código al ser importada.
// ============================================================

// Lección 01: Diferencia entre const y let, tipado básico en TypeScript
// import './bases/01-const-let'

// Lección 02: Template strings (literales de plantilla con ${})
// import './bases/02-template-string'

// Lección 03: Objetos literales e interfaces en TypeScript
// import './bases/03-object-literal'

// Lección 04: Arrays tipados y operador spread (...)
// import './bases/04-arrays'

// Lección 05: Funciones, tipos de retorno y callbacks
// import './bases/05-functions'

// Lección 06: Desestructuración de objetos y renombrado de variables
// import './bases/06-obj-destructuring'

// Lección 07: Desestructuración de arrays y tuplas
// import './bases/07-array-destructuring'

// Lección 08: Importaciones y exportaciones con módulos ES
// import './bases/08-import-export'

// Ejemplo de importar solo una función específica del módulo 08
// import { getHeroesByOwner } from './bases/08-import-export'

// Ejemplo de importar el enum Owner del archivo de datos
// import { Owner } from './data/heroes.data'

// Lección 09: Promesas tipadas con .then(), .catch() y .finally()
// import './bases/09-promises'

// Lección 10: Fetch API con tipado de respuesta (API de Giphy)
// import './bases/10-fetch'

// Lección 11: Async/Await + variables de entorno con Vite (ACTIVA)
import './bases/11-async-await'


// Inserta contenido HTML inicial dentro del elemento con id="app"
// El operador '!' le indica a TypeScript que el elemento siempre existe (non-null assertion)
// El genérico <HTMLDivElement> define el tipo esperado del elemento del DOM
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Hello World</h1>
  </div>
`

// Ejemplo comentado: llamar a una función exportada desde la lección 08
// console.log(getHeroesByOwner(Owner.DC))
