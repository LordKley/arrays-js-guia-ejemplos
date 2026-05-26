const beers = [
{ name: 'Heineken', price: 8.50, alcohol: 4.5 },
{ name: 'Stella Artois', price: 5.50, alcohol: 5.0 },
{ name: 'Corona', price: 5.20, alcohol: 4.5 },
{ name: 'Budweiser', price: 6, alcohol: 4.5 }
];
const encontrada = beers.find(element => element.name === 'Corona');
console.log(encontrada);
// { name: "Corona", price: 5.20, alcohol: 4.5 }
const beers2 = beers.filter(element => element.alcohol < 5);
console.log(beers2);
// [{name: "Heineken",...}, {name: "Corona",...}, {name: "Budweiser",...}]
