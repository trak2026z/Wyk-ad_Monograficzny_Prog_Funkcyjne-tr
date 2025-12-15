const R = require("ramda");
const { Maybe, Either } = require("../utils/fp-utils");

const filterByCategory = R.curry((category, list) =>
  category ? list.filter((p) => p.category === category) : list
);

const findProductsByIds = (ids, allProducts) => {
  return ids
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p) => p !== undefined);
};

const calculateTotal = (cartItems) =>
  cartItems.reduce((acc, item) => acc + item.price, 0);

const processCheckout = R.curry((userBalance, totalCost) =>
  userBalance >= totalCost
    ? Either.right(totalCost)
    : Either.left(`Brak środków. Koszt: ${totalCost}, Masz: ${userBalance}`)
);

module.exports = {
  filterByCategory,
  findProductsByIds,
  calculateTotal,
  processCheckout,
};
