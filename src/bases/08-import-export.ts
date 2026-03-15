import { heroes, type Hero, Owner } from "../data/heroes.data";

// colocar | undefinded para evitar el error de syntax de typescript
const getHeroesById = (id: number): Hero | undefined => {
  const hero = heroes.find((hero) => {
    return hero.id === id;
  });

  // Opcion 1 del undefined para el error del undefined
  // if (!hero) {
  //   throw new Error(`No existe el héroe con el id: ${id}`);
  // }

  return hero;
};

// console.log(getHeroesById(8))

export const getHeroesByOwner = (owner: Owner) => {
  const hero = heroes.filter(hero => hero.owner === owner);

  return hero;
};
