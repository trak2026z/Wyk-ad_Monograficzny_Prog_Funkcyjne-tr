const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { products, users } = require('./data/db');
const { filterByCategory, findProductsByIds, calculateTotal, processCheckout } = require('./core/logic');
const { Maybe } = require('./utils/fp-utils');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/products', (req, res) => {
  const category = req.query.category;
  const result = Maybe.fromNullable(category)
    .map(cat => filterByCategory(cat, products))
    .getOrElse(products);
  res.json(result);
});

app.get('/user', (req, res) => {
  res.json(users[0]);
});

app.post('/checkout', (req, res) => {
  const { productIds, customer } = req.body;
  const user = users[0];

  const itemsToBuy = findProductsByIds(productIds, products);
  
  if (itemsToBuy.length === 0) {
    return res.status(400).json({ status: 'error', msg: "Koszyk jest pusty" });
  }

  const totalCost = calculateTotal(itemsToBuy);
  const transaction = processCheckout(user.balance, totalCost);
  
  transaction.fold(
    errorMsg => res.status(400).json({ status: 'error', msg: errorMsg }),
    approvedCost => {
      user.balance -= approvedCost;
      
      // LOGOWANIE ADRESU (Symulacja wysyłki)
      if(customer) {
        console.log('--- NOWE ZAMÓWIENIE ---');
        console.log(`Klient: ${customer.firstName} ${customer.lastName}`);
        console.log(`Adres: ${customer.address}, ${customer.zip} ${customer.city}`);
        console.log(`Kwota: ${approvedCost} PLN`);
        console.log('-----------------------');
      }

      res.json({ 
        status: 'success', 
        msg: `Zamówienie przyjęte dla ${customer?.firstName || 'Klienta'}. Wysłano do realizacji.`, 
        newBalance: user.balance 
      });
    }
  );
});

app.listen(3000, () => console.log('Backend FP nasłuchuje na porcie 3000'));