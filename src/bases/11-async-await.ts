// ============================================================
// LECCIÓN 11: Async / Await + Variables de Entorno (ACTIVA)
// ============================================================
// 'async/await' es azúcar sintáctica sobre las Promesas.
// Permite escribir código asíncrono con una apariencia similar al código
// síncrono, evitando el encadenamiento de .then() y mejorando la legibilidad.

// Importamos solo el tipo de la respuesta de Giphy (no genera código en runtime)
import type { GiphyResponse } from "../data/gihpy.response";

// ---- VARIABLES DE ENTORNO CON VITE ----
// 'import.meta.env' es la forma que tiene Vite de exponer variables de entorno.
// Las variables deben comenzar con 'VITE_' para ser accesibles en el cliente.
// Se definen en el archivo '.env' en la raíz del proyecto (ej: VITE_API_KEY=abc123).
// Esto es más seguro que hardcodear la API key directamente en el código.
const API_KEY = import.meta.env.VITE_API_KEY;

// ---- FUNCIÓN PARA MOSTRAR EL GIF EN EL DOM ----
// Recibe una URL string y crea un elemento <img> que se inserta en el documento.
const createGifInsideDOM = (url: string) => {
  const imgElement = document.createElement('img');  // Crea el elemento <img>
  imgElement.src = url;                              // Asigna la URL de origen
  document.body.append(imgElement);                  // Lo agrega al final del body
}

// ---- FUNCIÓN ASYNC QUE OBTIENE UNA URL DE GIF ----
// La palabra clave 'async' antes de la función indica que:
// 1. La función siempre retorna una Promesa.
// 2. Dentro de ella podemos usar 'await' para "pausar" la ejecución
//    hasta que una Promesa se resuelva, sin bloquear el hilo principal.
//
// ': Promise<string>' es el tipo de retorno explícito:
// cuando se resuelva, la promesa entregará un string (la URL del gif).
const getRandomGifUrl = async (): Promise<string> => {

  // 'await' pausa la ejecución de esta función hasta que fetch() resuelva.
  // 'response' recibe el objeto Response con los datos HTTP crudos.
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`
  );

  // Otro 'await' para esperar que la conversión a JSON se complete.
  // Desestructuramos directamente con tipado: { data }: GiphyResponse
  // Esto garantiza que TypeScript conozca la forma del objeto.
  const { data }: GiphyResponse = await response.json();

  // Retornamos la URL de la imagen original del gif
  return data.images.original.url;
}

// ---- LLAMADA A LA FUNCIÓN ASYNC ----
// 'getRandomGifUrl()' retorna una Promesa<string>.
// Cuando se resuelve, pasamos el valor (la URL) directamente a 'createGifInsideDOM'
// como callback del .then(). Esto es equivalente a: .then(url => createGifInsideDOM(url))
getRandomGifUrl().then(createGifInsideDOM);

// ---- ALTERNATIVA CON MANEJO DE TIPO ----
// Esta versión verifica que la URL sea string antes de usarla.
// Es más defensiva, pero la versión de arriba funciona porque
// el tipo de retorno ya garantiza que es string.
//
// getRandomGifUrl().then((url) => typeof url === 'string' ?
//   createGifInsideDOM(url) :
//   console.warn('No se obtuvo la url')
// )
