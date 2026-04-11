// ============================================================
// LECCIÓN 08: Importaciones y Exportaciones (Módulos ES)
// ============================================================
// Los módulos permiten dividir el código en archivos separados y
// reutilizar funciones, interfaces y constantes entre ellos.

// Importamos elementos específicos del archivo de datos:
// - 'heroes': el array con los datos de los héroes
// - 'type Hero': solo el TIPO (interfaz), no genera código en el bundle final
// - 'Owner': el enum con los posibles dueños de los héroes
// El prefijo 'type' en la importación es buena práctica en TypeScript:
// indica que solo se usa para tipado, no en tiempo de ejecución.
import { heroes, type Hero, Owner } from "../data/heroes.data";

// ---- FUNCIÓN QUE BUSCA UN HÉROE POR ID ----
// El tipo de retorno es 'Hero | undefined' porque el método .find()
// puede no encontrar ningún elemento y devuelve 'undefined' en ese caso.
// TypeScript obliga a manejar esa posibilidad para evitar errores en runtime.
const getHeroesById = (id: number): Hero | undefined => {
  const hero = heroes.find((hero) => {
    return hero.id === id;
  });

  // OPCIÓN 1: Lanzar un error si no se encuentra el héroe.
  // Esto evita el 'undefined' pero detiene la ejecución.
  // if (!hero) {
  //   throw new Error(`No existe el héroe con el id: ${id}`);
  // }

  // OPCIÓN 2 (usada aquí): Retornar el resultado directamente.
  // Si no existe, retornará 'undefined'. El que llame a esta función
  // debe verificar si el resultado es undefined antes de usarlo.
  return hero;
};

// Ejemplo comentado: buscar un héroe que no existe (id: 8)
// Retornaría 'undefined' ya que no hay héroe con ese id
// console.log(getHeroesById(8))

// ---- EXPORTACIÓN DE FUNCIÓN ----
// La palabra clave 'export' permite que esta función sea importada
// desde otros archivos (como main.ts o cualquier otro módulo).
// Filtra el array 'heroes' y retorna solo los que pertenecen al 'owner' indicado.
export const getHeroesByOwner = (owner: Owner) => {
  const hero = heroes.filter(hero => hero.owner === owner);

  return hero;
};

// Nota: 'getHeroesById' NO está exportada (sin 'export'),
// por lo tanto solo puede usarse dentro de este archivo.
void getHeroesById; // Silencia la advertencia de "variable no usada" en este contexto educativo
