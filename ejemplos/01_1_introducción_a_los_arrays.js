const array1 = [1, 2, 3, 4, 5];
const array2 = [1, 2, 3, 4, 5];
console.log(array1 === array2);
// false — aunque tienen el mismo contenido, son distintos en memoria
array3 = array1;
console.log(array1 === array3);
// true — ambas variables apuntan al mismo lugar en memoria
