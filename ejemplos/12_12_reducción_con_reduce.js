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
