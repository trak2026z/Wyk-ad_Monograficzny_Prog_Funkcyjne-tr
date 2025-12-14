// Baza danych z prawdziwymi zdjęciami
const products = [
  { 
    id: 1, 
    name: "MacBook Pro M3", 
    category: "Laptopy", 
    price: 8999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000"
  },
  { 
    id: 2, 
    name: "Sony WH-1000XM5", 
    category: "Audio", 
    price: 1699,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000"
  },
  { 
    id: 3, 
    name: "Klawiatura MX Mechanical", 
    category: "Akcesoria", 
    price: 699,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000"
  },
  { 
    id: 4, 
    name: "Monitor Dell UltraSharp", 
    category: "Monitory", 
    price: 2400,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000"
  },
  { 
    id: 5, 
    name: "Mysz Logitech MX Master 3S", 
    category: "Akcesoria", 
    price: 499,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=1000"
  },
  { 
    id: 6, 
    name: "Głośnik JBL Flip 6", 
    category: "Audio", 
    price: 550,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=1000"
  }
];

// Użytkownik ma portfel
const users = [
  { id: 1, email: "klient@sklep.pl", balance: 15000 }
];

module.exports = { products, users };