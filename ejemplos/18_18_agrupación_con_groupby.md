# 18. Agrupación con groupBy()

El método Object.groupBy() (ES2024) agrupa los elementos de un array según una función de criterio:


## 18.1 Agrupar por propiedad



## 18.2 Agrupar por condición


## Código de ejemplo

```javascript
const beers = [
{ country: 'México', name: 'Corona', alcohol: 4.5 },
{ country: 'México', name: 'Pacifico', alcohol: 4.5 },
{ country: 'Alemania', name: "Beck's", alcohol: 5.0 },
{ country: 'Alemania', name: 'Paulaner', alcohol: 5.0 },
{ country: 'Bélgica', name: 'Duvel', alcohol: 6.0 },
{ country: 'Bélgica', name: 'Chimay', alcohol: 7.0 },
];
const beersGroup = Object.groupBy(beers, beers => beers.country);
console.log(beersGroup);
// {
//   México: [{...}, {...}],
//   Alemania: [{...}, {...}],
//   Bélgica: [{...}, {...}]
// }
const beersGroup = Object.groupBy(beers,
beers => beers.alcohol > 5 ? 'fuertes' : 'ligeras');
console.log(beersGroup);
// {
//   ligeras: [{...}, {...}, {...}, {...}],
//   fuertes: [{...}, {...}]
// }
```
