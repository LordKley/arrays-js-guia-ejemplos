# 16. Números Aleatorios en Arrays

Para obtener un elemento aleatorio de un array:

Explicación:

  - Math.random(): genera un número decimal entre 0 y 1.

  - Math.random() * numbers.length: escala al rango del array.

  - Math.floor(): redondea hacia abajo para obtener un índice válido.

## Código de ejemplo

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let random = numbers[Math.floor(Math.random() * numbers.length)];
console.log(random);
// Cada ejecución muestra un número diferente
```
