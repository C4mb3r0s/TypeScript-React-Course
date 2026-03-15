const myArray: number[] = [1, 2, 3, 4, 5, 6]

// se recomienda el uso de structredClone
const myArray2 = [...myArray]
// myArray.push(10)
// myArray.push(11

myArray2.push(7)

console.log({ myArray, myArray2 })

// for (const myNumber of myArray) {
//   console.log(myNumber + 10)
// }
