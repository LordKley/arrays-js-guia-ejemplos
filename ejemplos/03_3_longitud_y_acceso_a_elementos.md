# 3. Longitud y Acceso a Elementos


## 3.1 Propiedad length


La propiedad length devuelve el número de elementos del array:


## 3.2 Acceso por índice



## 3.3 Método at() (ES2022)


El método at() permite acceder usando índices negativos, facilitando el acceso al final del array:

## Código de ejemplo

```javascript
let numbers = [2, 5, 6, 3, 10];
console.log(numbers.length);
// 5
let numbers = [2, 5, 6, 3, 10];
console.log(numbers[0]);
// 2 (primer elemento)
console.log(numbers[numbers.length - 1]);
// 10 (último elemento)
let numbers = [2, 5, 6, 3, 10, 6, 7];
console.log(numbers.at(-1));
// 7 (último elemento)
console.log(numbers.at(-2));
// 6 (penúltimo elemento)
```
