# 5. Métodos Mutables

Los métodos mutables modifican el array original. Es importante tener esto en cuenta para evitar efectos secundarios no deseados.


## 5.1 fill() — Rellenar un array



## 5.2 push() — Agregar al final



## 5.3 unshift() — Agregar al inicio



## 5.4 pop() — Eliminar del final


## Código de ejemplo

```javascript
const arrayCero = new Array(10).fill(0);
console.log(arrayCero);
// [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
// fill(valor, inicio, fin)
let beers = ['erdinger', 'corona', 'delirium', 'budweiser', 'budlight'];
beers.fill('ron', 1, 3);
console.log(beers);
// ["erdinger", "ron", "ron", "budweiser", "budlight"]
let beers = ['erdinger', 'corona', 'delirium'];
beers.push('heineken');
console.log(beers);
// ["erdinger", "corona", "delirium", "heineken"]
let beers = ['erdinger', 'corona', 'delirium'];
beers.unshift('modelo especial');
console.log(beers);
// ["modelo especial", "erdinger", "corona", "delirium"]
let beers = ['erdinger', 'corona', 'delirium'];
let b = beers.pop();
console.log(b);
// "delirium"
console.log(beers);
// ["erdinger", "corona"]
let beers = ['erdinger', 'corona', 'delirium'];
let b2 = beers.shift();
console.log(b2);
// "erdinger"
// splice(posición, elementosAEliminar, elementosAAgregar...)
let beers = ['erdinger', 'corona', 'delirium'];
// Agregar en la posición 2 sin eliminar
beers.splice(2, 0, 'fuller');
console.log(beers);
// ["erdinger", "corona", "fuller", "delirium"]
// Eliminar 3 elementos desde la posición 2
let numeros = [15, 80, 650, 50.30, -10];
numeros.splice(2, 3);
console.log(numeros);
// [15, 80]
```
