const R = require('ramda');
const { Maybe, Either } = require('../utils/fp-utils');

// Czysta funkcja filtrująca
const filterByCategory = R.curry((category, list) => 
  category ? list.filter(p => p.category === category) : list
);

// Znajdowanie wielu produktów po ID (pomocnicza)
const findProductsByIds = (ids, allProducts) => {
  return ids.map(id => allProducts.find(p => p.id === id)).filter(p => p !== undefined);
};

// Obliczanie sumy koszyka (Reduce)
const calculateTotal = (cartItems) => cartItems.reduce((acc, item) => acc + item.price, 0);

// Walidacja transakcji (Monada Either)
// Sprawdza czy usera stać na CAŁY koszyk
const processCheckout = R.curry((userBalance, totalCost) => 
  userBalance >= totalCost 
    ? Either.right(totalCost) 
    : Either.left(`Brak środków. Koszt: ${totalCost}, Masz: ${userBalance}`)
);

module.exports = { filterByCategory, findProductsByIds, calculateTotal, processCheckout };