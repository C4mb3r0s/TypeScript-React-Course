// ============================================================
// LECCIÓN 09: Promesas Tipadas en TypeScript
// ============================================================
// Una Promesa (Promise) representa una operación asíncrona que puede
// completarse con éxito (resolve) o fallar (reject) en el futuro.
// En TypeScript se puede indicar el tipo del valor que resolverá la promesa.

// ---- CREACIÓN DE UNA PROMESA ----
// Promise<number> indica que cuando la promesa se resuelva exitosamente,
// el valor resultante será de tipo 'number'.
// El constructor recibe una función ejecutora con dos parámetros:
// - resolve: función que se llama cuando la operación fue exitosa
// - reject: función que se llama cuando la operación falló
const myPromise = new Promise<number>((resolve, _reject) => {
  // setTimeout simula una operación asíncrona (como una petición a un servidor)
  // que tarda 2000ms (2 segundos) en completarse
  setTimeout(() => {
    // Llamamos a 'resolve' con el valor 10, indicando que la promesa fue exitosa.
    // TypeScript verificará que el valor pasado sea de tipo 'number'.
    resolve(10)

    // Si en cambio llamáramos a 'reject', la promesa fallaría
    // y el control pasaría al bloque .catch()
    // reject('Mi amigo se perdio')
  }, 2000);
})

// ---- ENCADENAMIENTO DE PROMESAS ----
// Las promesas usan un patrón de encadenamiento con métodos:

myPromise
  // .then() se ejecuta cuando la promesa se resuelve exitosamente.
  // 'myMoneyIsBack' recibe el valor con el que se llamó a resolve() → 10
  .then(myMoneyIsBack => {
    console.log(`Tengo mi dinero, que es un total de: ${myMoneyIsBack}`);
  })

  // .catch() se ejecuta SOLO si la promesa fue rechazada con reject().
  // 'reason' contiene el mensaje o error que se pasó a reject().
  .catch(reason => {
    console.warn(reason)
  })

  // .finally() se ejecuta SIEMPRE, sin importar si la promesa
  // fue exitosa o falló. Ideal para limpiar recursos o estado de carga.
  .finally(() => {
    console.log('A seguir con mi vida');
  });
