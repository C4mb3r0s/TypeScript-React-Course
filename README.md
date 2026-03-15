# 🚀 Proyecto de Reforzamiento - Fundamentos TypeScript para React

Este proyecto contiene 11 conceptos fundamentales de JavaScript/TypeScript que son esenciales para trabajar con React. Cada archivo en la carpeta `src/bases/` cubre un concepto específico con ejemplos prácticos.

## 📋 Tabla de Contenido

- [Instalación](#instalación)
- [Variables y Constantes](#1-const-y-let)
- [Template Strings](#2-template-strings)
- [Objetos Literales](#3-object-literal)
- [Arrays](#4-arrays)
- [Funciones](#5-funciones)
- [Desestructuración de Objetos](#6-desestructuración-de-objetos)
- [Desestructuración de Arrays](#7-desestructuración-de-arrays)
- [Import y Export](#8-import-y-export)
- [Promesas](#9-promesas)
- [Fetch API](#10-fetch-api)
- [Async/Await](#11-async-await)

---

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build
```

**Nota:** No olvides crear un archivo `.env` en la raíz del proyecto basándote en `.env.example`

---

## 📚 Conceptos Fundamentales

### 1. Const y Let
**Archivo:** `src/bases/01-const-let.ts`

#### ¿Qué aprenderás?
- Diferencia entre `const` y `let`
- Cuándo usar cada uno
- Tipado de variables en TypeScript

#### ¿Por qué es importante?
En React, el manejo correcto de variables es crucial. `const` se usa para valores que no cambian (la mayoría de los casos), mientras que `let` se usa cuando el valor puede mutar. Esto previene errores y hace el código más predecible.

#### Casos de uso en React:
- **const:** Para componentes, funciones, y valores que no cambian
- **let:** Raramente usado en React moderno (se prefiere inmutabilidad)

```typescript
const firstName: string = 'Eduardo'  // No puede reasignarse
let diceNumber: number = 5          // Puede cambiar su valor
```

---

### 2. Template Strings
**Archivo:** `src/bases/02-template-string.ts`

#### ¿Qué aprenderás?
- Interpolación de variables
- Concatenación de strings de forma moderna
- Expresiones dentro de template strings

#### ¿Por qué es importante?
Los template strings son fundamentales en React para crear mensajes dinámicos, construir clases CSS condicionales, y generar contenido JSX con datos variables.

#### Casos de uso en React:
- Renderizar texto dinámico en componentes
- Crear classNames condicionales
- Construir URLs con parámetros

```typescript
const fullName = `${firstName} ${lastName} ${1 + 1}` // Eduardo O'neal 2
```

---

### 3. Object Literal
**Archivo:** `src/bases/03-object-literal.ts`

#### ¿Qué aprenderás?
- Creación de objetos en TypeScript
- Interfaces para tipar objetos
- Clonación profunda con `structuredClone`
- Interfaces anidadas

#### ¿Por qué es importante?
Los objetos son la estructura de datos más común en React. El estado de los componentes, las props, y los datos de APIs son objetos. Saber clonarlos correctamente es esencial para mantener la inmutabilidad.

#### Casos de uso en React:
- Definir el estado de componentes
- Tipar props de componentes
- Trabajar con respuestas de APIs
- Actualizar estado sin mutar el original

```typescript
interface Person {
  firstName: string
  lastName: string
  age: number
  address: Address
}

// Clonación correcta (importante para React)
const spiderman = structuredClone(ironman)
```

---

### 4. Arrays
**Archivo:** `src/bases/04-arrays.ts`

#### ¿Qué aprenderás?
- Trabajar con arrays tipados
- Spread operator para clonar arrays
- Métodos de arrays (push, map, filter, etc.)

#### ¿Por qué es importante?
Los arrays son fundamentales en React para renderizar listas de elementos. La inmutabilidad de arrays es crucial al actualizar el estado, ya que React detecta cambios por referencia.

#### Casos de uso en React:
- Renderizar listas con `.map()`
- Filtrar datos con `.filter()`
- Actualizar arrays en el estado sin mutarlos
- Trabajar con múltiples elementos

```typescript
// ❌ Evitar: Muta el array original
myArray.push(10)

// ✅ Recomendado: Crea una nueva copia
const myArray2 = [...myArray]
myArray2.push(7)
```

---

### 5. Funciones
**Archivo:** `src/bases/05-functions.ts`

#### ¿Qué aprenderás?
- Funciones tradicionales vs arrow functions
- Tipado de parámetros y retorno
- Return implícito
- Callbacks en métodos de arrays

#### ¿Por qué es importante?
Las funciones son la base de React. Los componentes son funciones, los event handlers son funciones, y los hooks retornan funciones. Dominar las arrow functions y el tipado es esencial.

#### Casos de uso en React:
- Definir componentes funcionales
- Event handlers (`onClick`, `onChange`, etc.)
- Callbacks en hooks como `useEffect`
- Funciones de transformación de datos

```typescript
// Arrow function con return implícito
const greet2 = (name: string) => `Hola ${name}`

// Return implícito con objetos
const getUser2 = (): User => ({
  uid: '237-4382',
  username: 'Farlopa2'
})
```

---

### 6. Desestructuración de Objetos
**Archivo:** `src/bases/06-obj-destructuring.ts`

#### ¿Qué aprenderás?
- Extraer propiedades de objetos
- Renombrar variables al desestructurar
- Desestructuración anidada
- Desestructuración en parámetros de función

#### ¿Por qué es importante?
La desestructuración hace el código más limpio y legible. En React, es común desestructurar props, estado, y valores retornados por hooks. Es un patrón omnipresente.

#### Casos de uso en React:
- Desestructurar props en componentes
- Extraer valores de hooks: `const { data, loading } = useFetch()`
- Trabajar con objetos del estado
- Simplificar el acceso a propiedades anidadas

```typescript
// Desestructuración con renombre
const { name: ironmanName, age: ironmanAge, key } = person

// Desestructuración en parámetros
const useContext = ({ key, name, age, rank }: Hero) => {
  return { keyName: key, user: { name, age }, rank }
}
```

---

### 7. Desestructuración de Arrays
**Archivo:** `src/bases/07-array-destructuring.ts`

#### ¿Qué aprenderás?
- Extraer elementos específicos de arrays
- Saltar elementos con comas
- Desestructuración de tuplas
- Uso de `as const` para inferencia de tipos

#### ¿Por qué es importante?
Esta técnica es la base de hooks como `useState`. Entender cómo funciona te permitirá crear tus propios hooks personalizados y usar eficientemente los hooks de React.

#### Casos de uso en React:
- `const [state, setState] = useState(initialValue)`
- Hooks personalizados que retornan arrays
- Extraer valores específicos de arrays de datos

```typescript
// Patrón usado en useState de React
const useState = (value: string) => {
  return [
    value,
    (newValue: string) => { console.log(newValue) }
  ] as const
}

const [name, setName] = useState('Eduardo')
```

---

### 8. Import y Export
**Archivo:** `src/bases/08-import-export.ts`

#### ¿Qué aprenderás?
- Exportar e importar funciones y tipos
- Named exports vs default exports
- Importar tipos con `type`
- Organización de código en módulos

#### ¿Por qué es importante?
React promueve la modularización. Cada componente, hook personalizado, y utilidad debe estar en su propio archivo. Dominar imports/exports es fundamental para estructurar aplicaciones escalables.

#### Casos de uso en React:
- Importar componentes: `import { Button } from './components'`
- Exportar componentes personalizados
- Compartir tipos entre archivos
- Importar hooks y utilidades

```typescript
import { heroes, type Hero, Owner } from "../data/heroes.data"

export const getHeroesByOwner = (owner: Owner) => {
  return heroes.filter(hero => hero.owner === owner)
}
```

---

### 9. Promesas
**Archivo:** `src/bases/09-promises.ts`

#### ¿Qué aprenderás?
- Creación y consumo de promesas
- Manejo de resolve y reject
- `.then()`, `.catch()`, `.finally()`
- Tipado de promesas

#### ¿Por qué es importante?
Las promesas son la base de las operaciones asíncronas en JavaScript. Aunque en React moderno usamos async/await, entender promesas es crucial para trabajar con APIs, timers, y operaciones asíncronas.

#### Casos de uso en React:
- Llamadas a APIs
- Operaciones asíncronas en useEffect
- Manejo de errores en peticiones
- Librerías que retornan promesas

```typescript
const myPromise = new Promise<number>((resolve, reject) => {
  setTimeout(() => {
    resolve(10)
  }, 2000)
})

myPromise
  .then(myMoneyIsBack => console.log(`Tengo: ${myMoneyIsBack}`))
  .catch(reason => console.warn(reason))
  .finally(() => console.log('Finalizado'))
```

---

### 10. Fetch API
**Archivo:** `src/bases/10-fetch.ts`

#### ¿Qué aprenderás?
- Realizar peticiones HTTP con fetch
- Tipar respuestas de APIs
- Encadenar promesas
- Manipulación del DOM con respuestas

#### ¿Por qué es importante?
Fetch es la API estándar para comunicarse con backends. En React, las llamadas a APIs son fundamentales para obtener y enviar datos. Este archivo muestra cómo consumir una API real (Giphy).

#### Casos de uso en React:
- Obtener datos de un backend
- Consumir APIs REST
- Cargar datos al montar componentes
- Sincronizar estado con un servidor

```typescript
fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`)
  .then(response => response.json())
  .then(({ data }: GiphyResponse) => {
    createImageInsideDOM(data.images.original.url)
  })
  .catch(err => console.log(err))
```

---

### 11. Async/Await
**Archivo:** `src/bases/11-async-await.ts`

#### ¿Qué aprenderás?
- Sintaxis async/await para promesas
- Funciones asíncronas con tipado
- Uso de variables de entorno con Vite
- Código más limpio y legible

#### ¿Por qué es importante?
Async/await es la forma moderna y preferida de manejar asincronía en React. Hace que el código sea más legible y fácil de mantener. Es el estándar en aplicaciones React modernas.

#### Casos de uso en React:
- Peticiones HTTP en useEffect
- Hooks personalizados asíncronos
- Manejo de múltiples peticiones
- Código asíncrono más limpio

```typescript
const getRandomGifUrl = async (): Promise<string> => {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
  )
  const { data }: GiphyResponse = await response.json()
  return data.images.original.url
}

getRandomGifUrl().then(createGifInsideDOM)
```

---

## 🔑 Variables de Entorno

Este proyecto utiliza variables de entorno para manejar configuraciones sensibles como API keys.

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```bash
VITE_API_KEY=tu_api_key_de_giphy
```

Para obtener una API key de Giphy:
1. Ve a [developers.giphy.com](https://developers.giphy.com/)
2. Crea una cuenta gratuita
3. Crea una nueva app
4. Copia tu API key

---

## 📦 Tecnologías

- **Vite** - Build tool y dev server ultrarrápido
- **TypeScript** - Superset de JavaScript con tipado estático
- **Dotenv** - Manejo de variables de entorno

---

## 🎯 Próximos Pasos

Después de dominar estos conceptos, estarás listo para:

1. ✅ Crear componentes de React
2. ✅ Usar hooks (useState, useEffect, etc.)
3. ✅ Consumir APIs en aplicaciones React
4. ✅ Manejar estado y props correctamente
5. ✅ Escribir código React con TypeScript

---

## 📝 Licencia

Este proyecto es de uso educativo.

---

## 👨‍💻 Autor

**Eduardo Camberos**

- 📧 Email: [ecamberos78@gmail.com](mailto:ecamberos78@gmail.com)
- 🐙 GitHub: [@C4mb3r0s](https://github.com/C4mb3r0s)

---

Proyecto de reforzamiento para aprender los fundamentos necesarios antes de trabajar con React.
