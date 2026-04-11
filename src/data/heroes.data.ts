// ============================================================
// DATOS COMPARTIDOS: Héroes y su dueño (DC o Marvel)
// ============================================================
// Este archivo exporta la interfaz, el enum y el array de héroes
// para que puedan ser importados por otros módulos del proyecto.

// ---- INTERFAZ HERO ----
// Define la "forma" (shape) que debe tener cada objeto héroe.
// TypeScript verifica que todos los objetos del array 'heroes'
// cumplan exactamente con esta estructura.
export interface Hero {
  id: number      // Identificador único del héroe
  name: string    // Nombre del héroe
  owner: Owner    // Empresa dueña del personaje (DC o Marvel)
}

// ---- ALTERNATIVA SIN ENUM (comentada) ----
// Se podría usar un 'type' con unión de strings literales en lugar de un enum.
// Ventaja del type: más simple, no genera código JavaScript.
// Ventaja del enum: mayor legibilidad y autocompletado. Pero en proyectos modernos
// de TypeScript se prefiere el type porque el enum genera código extra en el bundle.
// type Owner = 'DC' | 'Marvel'

// ---- ENUM OWNER ----
// Un enum es una colección de constantes con nombre.
// Aquí definimos los dos posibles dueños de un héroe.
// Al asignar valores string ('DC', 'Marvel'), evitamos usar
// números mágicos y hacemos el código más legible y refactorizable.
// NOTA: Con la opción 'erasableSyntaxOnly' del tsconfig, los enums
// de TypeScript no son permitidos porque generan código JS en runtime.
// La alternativa recomendada es usar 'as const' o un type de unión.
export enum Owner {
  DC = 'DC',        // Personajes del universo DC Comics
  Marvel = 'Marvel' // Personajes del universo Marvel Comics
}

// ---- ARRAY DE HÉROES ----
// 'Hero[]' indica que es un array donde cada elemento debe cumplir
// con la interfaz 'Hero'. TypeScript verificará cada objeto del array.
// 'export' permite importar este array desde otros archivos.
export const heroes: Hero[] = [
  {
    id: 1,
    name: 'Batman',
    owner: Owner.DC,       // Usamos el enum para evitar strings "mágicos"
  },
  {
    id: 2,
    name: 'Spiderman',
    owner: Owner.Marvel,
  },
  {
    id: 3,
    name: 'Superman',
    owner: Owner.Marvel,
  },
  {
    id: 4,
    name: 'Flash',
    owner: Owner.DC,
  },
  {
    id: 5,
    name: 'Wolverine',
    owner: Owner.Marvel,
  },
];
