const person = {
  name: 'Tony',
  age: 45,
  key: 'Ironman'
}

// Paso largo para sacar las propiedades del objeto
// const name = person.name
// const age = person.age
// const key = person.key

const { name: ironmanName, age: ironmanAge, key } = person

console.log({ ironmanName, ironmanAge, key })

interface Hero {
  name: string
  age: number
  key: string
  rank?: string
}

const useContext = ({ key, name, age, rank }: Hero) => {
  return {
    keyName: key,
    user: {
      // name: name,
      // age: age,
      name,
      age
    },
    rank: rank
  }
}

const { keyName, user: { name, age }, rank } = useContext(person)
// const context = useContext(person)

console.log({ rank, keyName, name, age })
