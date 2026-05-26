const beers = [
{ name: 'Heineken', price: 8.50, alcohol: 4.5 },
{ name: 'Stella Artois', price: 5.50, alcohol: 5.0 },
{ name: 'Corona', price: 5.20, alcohol: 4.5 },
{ name: 'Budweiser', price: 6, alcohol: 3.5 }
];
const beers2 = beers.map(element => {
return {
name: element.name,
price: element.price * 2,
alcohol: element.alcohol
};
});
console.log(beers2);
// Mismo nombre, precio duplicado, mismo alcohol
// beers original no se modifica
