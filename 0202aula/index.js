const express = require('express');
const exphbs = require('express-handlebars');
const { parse } = require('node:path');
const { title } = require('node:process');
const app = express();
const port = 3000

app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars');
app.use(express.static('public'));

const products = [
  {
    id: 1,
    title: "Livro de NodeJS",
    price: 12.99,
    image: "/images/livro_NodeJs.png",
    description: "Aprenda Node.js do básico ao avançado, criando APIs modernas.",
    author: "João Silva",
    pages: 320,
    purchases: 120,
    comments: [
      { user: "Ana", text: "Muito completo e fácil de entender!" },
      { user: "Carlos", text: "Excelente para backend." }
    ]
  },
  {
    id: 2,
    title: "Livro de ReactJS",
    image: "/images/livro_ReactJS.png",
    price: 15.99,
    description: "Crie interfaces modernas e performáticas com React.",
    author: "Maria Souza",
    pages: 280,
    purchases: 95,
    comments: [
      { user: "Marcos", text: "Ótimo para iniciantes." }
    ]
  },
  {
    id: 3,
    title: "Livro de VueJS",
    image: "/images/livro_de_VueJS.png",
    price: 10.99,
    description: "Aprenda Vue.js de forma simples e prática.",
    author: "Pedro Lima",
    pages: 250,
    purchases: 60,
    comments: []
  }
];



app.get('/', (req, res) => {
    res.render('home', { products })
})

app.get('/product/:id', (req, res) => {
    const product = products[parseInt(req.params.id) - 1]
    res.render('product', { product })
 })

 app.get('/sobre', (req, res) => {
    res.render('sobre')
})

app.get('/contato', (req, res) => {
    res.render('contato')
})


app.listen(port, () => {
    console.log(`O servidor está rodando na porta ${port}`)
})