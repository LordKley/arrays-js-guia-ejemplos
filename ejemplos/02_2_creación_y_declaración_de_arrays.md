# 2. Creación y Declaración de Arrays

Existen varias formas de crear un array en JavaScript:


## 2.1 Notación literal (recomendada)


let mixto = [1, 'hola', true, {nombre: 'Juan'}, [2, 3]];


## 2.2 Con el constructor new Array()



## 2.3 Array.from()


## Código de ejemplo

```javascript
let numeros = [15, 80, 650, 50.30, -10];
let frutas = ['manzanas', 'peras', 'naranjas', 'mangos'];
let numeros = new Array(1, 2, 3, 4, 5);
let arrayVacio = new Array(10);
// Crea un array con 10 posiciones vacías
let nuevoArray = Array.from('hector');
console.log(nuevoArray);
// ["h", "e", "c", "t", "o", "r"]
let numeros = Array.from({length: 10}, (val, index) => index);
console.log(numeros);
// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
```
