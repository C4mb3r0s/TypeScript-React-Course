/**
 * Example of array destructuring in TypeScript.
 * Shows how to extract specific elements from arrays and returned tuples.
 */

// Array of Dragon Ball character names
const characterNames = ['Goku', 'Vegeta', 'Trunks']

// Destructure to get the third character (Trunks)
const [, , p3] = characterNames

console.log({ p3 }) // Output: { p3: 'Trunks' }

/**
 * Returns a tuple with a string and a number.
 * Uses 'as const' to infer tuple types.
 */
const returnsArrayFn = () => {
  return [
    'ABC',
    123
  ] as const
}

// Destructure the returned tuple into variables
const [letters, numbers] = returnsArrayFn()

console.log(letters + 100) // Output: 'ABC100'
console.log(numbers + 100) // Output: 223

const useState = (value: string) => {
  return [
    value,
    (newValue: string) => {
      console.log(newValue)
    }
  ] as const
}

const [name, setName] = useState('Eduardo')
console.log(name) // Output: 'Eduardo'
setName('Eduardo') // Output: 'Eduardo' (from the updateValue function)
