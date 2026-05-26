const numbers = [1, 2, 3, 4];
function sum(a, b, c, d) {
return a + b + c + d;
}
console.log(sum(...numbers));
// 10
let beers = ['erdinger', 'corona', 'delirium', 'budweiser', 'budlight'];
const numbers = [1, 2, 3, 4];
const mix = [...beers, 'perro', 'gato', ...numbers];
console.log(mix);
// ["erdinger", "corona", "delirium", "budweiser", "budlight", "perro", "gato", 1, 2, 3, 4]
const numbers = [1, 2, 3, 4];
const numbers2 = [...numbers];
numbers2[0] = 100;
numbers[1] = 200;
console.log(numbers);
// [1, 200, 3, 4]
console.log(numbers2);
// [100, 2, 3, 4]
