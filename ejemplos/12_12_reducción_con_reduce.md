# 12. Reducción con reduce()

El método reduce() ejecuta una función reductora sobre cada elemento, devolviendo un único valor como resultado (puede ser un número, string, objeto, etc.).

Explicación:

  - acumulador: valor que se va acumulando (inicia en 0).

  - elementoActual: cada elemento del array.

  - El tercer parámetro (0) es el valor inicial del acumulador.

## Código de ejemplo

```javascript
const beers = [
{ name: 'Heineken', price: 4.50, alcohol: 4.5 },
{ name: 'Stella Artois', price: 5.50, alcohol: 5.0 },
{ name: 'Corona', price: 2.50, alcohol: 4.5 },
{ name: 'Budweiser', price: 6, alcohol: 3.5 },
{ name: 'Corona', price: 1, alcohol: 1 }
];
// Sumar todos los precios
const sum = beers.reduce((acumulador, elementoActual) => {
return acumulador + elementoActual.price;
}, 0);
console.log(sum);
// 19.5
```
