// ============================================================
// LECCIÓN 10: Fetch API con Tipado de Respuesta
// ============================================================
// 'fetch' es la API nativa del navegador para realizar peticiones HTTP.
// Aquí se combina con tipos de TypeScript para tener seguridad sobre
// la estructura de los datos que devuelve el servidor.

// Importamos SOLO el tipo (no genera código en runtime).
// 'GiphyResponse' describe la estructura del JSON que retorna la API de Giphy.
import type { GiphyResponse } from "../data/gihpy.response";

// Llave de API para autenticarse con el servicio de Giphy.
// NOTA: En producción NUNCA se debe hardcodear una API key en el código.
// La lección 11 muestra la forma correcta: usar variables de entorno.
const API_KEY = 'sTe7G7mc3bSiQIm7pmUNBKgJXsqzR3MX';

// ---- REALIZANDO LA PETICIÓN CON fetch ----
// fetch() devuelve una Promesa que resuelve con un objeto 'Response'.
// El resultado aún no es el JSON, solo la respuesta HTTP cruda.
const myRequest = fetch(
  `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g`
);

// ---- PROCESANDO LA RESPUESTA CON ENCADENAMIENTO DE PROMESAS ----
myRequest
  // PASO 1: Convertimos la respuesta HTTP a JSON.
  // response.json() devuelve otra Promesa que resuelve con el objeto JavaScript.
  .then((response) => response.json())

  // PASO 2: Recibimos el objeto JSON ya parseado.
  // Usamos desestructuración con tipado: { data }: GiphyResponse
  // Esto le dice a TypeScript que el objeto tiene la forma de GiphyResponse,
  // permitiendo el autocompletado y la verificación de tipos en 'data'.
  .then(({ data }: GiphyResponse) => {
    // Accedemos a la URL de la imagen original dentro de la respuesta
    const imageUrl = data.images.original.url;

    // Verificamos que la URL sea un string válido antes de usarla.
    // Esto es necesario porque 'url' podría ser undefined según nuestra interfaz.
    if (typeof imageUrl === 'string') {
      createImageInsideDOM(imageUrl);
    }
  })

  // PASO 3: Manejamos cualquier error de red o de la petición
  .catch(err => {
    console.log(err)
  })

// ---- FUNCIÓN PARA MOSTRAR LA IMAGEN EN EL DOM ----
// Esta función recibe una URL y crea un elemento <img> que se agrega al body.
// 'document.createElement' crea el elemento HTML en memoria.
// 'document.body.append' lo inserta al final del body del documento.
const createImageInsideDOM = (url: string) => {
  const imgElement = document.createElement('img');  // Crea <img>
  imgElement.src = url;                              // Asigna la URL como fuente
  document.body.append(imgElement);                  // Lo agrega al DOM
}
