# 14. Inversión con reverse()

El método reverse() invierte el orden de los elementos in-place (modifica el original).

## Código de ejemplo

```javascript
const beers = [
{ name: 'Heineken', price: 8.50, alcohol: 4.5 },
{ name: 'Stella Artois', price: 5.50, alcohol: 5.0 },
{ name: 'Corona', price: 5.20, alcohol: 4.5 },
{ name: 'Budweiser', price: 6, alcohol: 3.5 }
];
beers.reverse();
console.log(beers);
// Budweiser, Corona, Stella, Heineken
```
