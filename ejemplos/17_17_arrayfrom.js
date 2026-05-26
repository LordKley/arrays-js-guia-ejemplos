const newArray = Array.from('hector');
console.log(newArray);
// ["h", "e", "c", "t", "o", "r"]
const newNumber = Array.from({length: 10}, (val, index) => index);
console.log(newNumber);
// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
