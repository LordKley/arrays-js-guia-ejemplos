# 15. Arrays de Funciones

En JavaScript, las funciones son ciudadanos de primera clase, lo que significa que pueden almacenarse en arrays como cualquier otro valor:

Utilidad: Esta técnica es útil para crear pipelines de funciones, sistemas de plugins, o estrategias de validación.

## Código de ejemplo

```javascript
const fns = [
() => console.log('soy el primero'),
() => console.log('soy el segundo'),
() => console.log('soy el tercero'),
];
fns.forEach(element => element());
// "soy el primero"
// "soy el segundo"
// "soy el tercero"
```
