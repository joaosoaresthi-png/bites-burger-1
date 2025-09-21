const express = require('express');
const cors = require('cors');
// Removi dependências não usadas neste trecho para simplificar
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- BANCO DE DADOS EM MEMÓRIA ---
let products = [
  { "id": 1, "name": "Combo Brutus chespy bacon individual", "description": "Brutus Cheddar + Batata 150g + Refrigerante 350ml", "price": 26.90, "originalPrice": 38.80, "image": "http://localhost:3000/uploads/placeholder.png", "category": "combos" },
  { "id": 2, "name": "Combo Família 4 Cheddar", "description": "4 Brutus Cheddar + Batata 500g + Refrigerante 2L", "price": 57.90, "originalPrice": 53.00, "image": "http://localhost:3000/uploads/placeholder.png", "category": "combos", "isRecommended": true },
  { "id": 3, "name": "Combo Casal Simples", "description": "2 Hambúrgueres Clássicos + Batata 300g + 2 Refrigerantes 350ml", "price": 45.00, "image": "http://localhost:3000/uploads/placeholder.png", "category": "combos" }
];

let categories = [
  { id: 'combos', name: 'Combos', emoji: '🍔' },
  { id: 'burgers', name: 'Hambúrgueres', emoji: '🔥' },
  { id: 'sobremesas', name: 'Sobremesas', emoji: '🍰' },
  { id: 'bebidas', name: 'Bebidas', emoji: '🥤' },
];

// === ROTAS PRINCIPAIS DA API ===

// Rota de teste
app.get('/', (req, res) => res.send('<h1>API do Cardápio está a funcionar!</h1>'));

// Rota que serve as CATEGORIAS
app.get('/categories', (req, res) => {
  res.json(categories);
});

// Rota que serve os PRODUTOS
app.get('/products', (req, res) => {
  res.json(products);
});

// ... (Suas outras rotas como /upload e /create-payment podem vir aqui)


// --- INICIAR O SERVIDOR ---
app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});