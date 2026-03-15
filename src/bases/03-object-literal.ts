// Interface no recomendado
// interface Person {
//   firstName: String
//   lastName: String
//   age: Number
//   // Se coloca el ? para decirle quue puede o no tener esta propiedad
//   address?: {
//     zipCode: Number
//     city: String
//   }
// }

interface Person {
  firstName: string
  lastName: string
  age: number
  // Se coloca que es una interface con el mismo nombre para tratar el objeto de manera independiente
  address: Address
}

interface Address {
  zipCode: number
  city: string
}

const ironman: Person = {
  firstName: 'Tony',
  lastName: 'Stark',
  age: 45,
  address: {
    zipCode: 937490,
    city: 'New York'
  }
}


console.log(ironman)

// como crear correctamete un clon de un objet
// const spiderman = structuredClone(ironman)
//
// spiderman.name = 'Peter'
// spiderman.lastName = 'Parker'
// spiderman.age = 50
// spiderman.address.city = 'San José'
//
// console.log(ironman, spiderman)
