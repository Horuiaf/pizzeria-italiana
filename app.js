// Dependencies
const express = require('express');
const exphbs = require('express-handlebars');

// App Setup
const app = express();

// Handlebars Configuration
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    defaultLayout: 'default',
    layoutsDir: 'views/layouts',
    partialsDir: 'views/partials'
  })
);

app.set('view engine', 'hbs');
app.set('views', './views');

// Static Files
app.use(express.static('public'));

// Helper Function
function renderPage(res, view, activePage, title) {
  res.render(view, {
    state: { [activePage]: true },
    head: { title }
  });
}

// Routes
app.get('/', (req, res) => {
  renderPage(res, 'index', 'HomePage', 'Pizzeria Italiana - Home');
});

app.get('/menu', (req, res) => {
  renderPage(res, 'menu', 'menu', 'Our Menu');
});

app.get('/aboutUs', (req, res) => {
  renderPage(res, 'aboutUs', 'about', 'About Us');
});


app.get('/contact', (req, res) => {
  renderPage(res, 'contact', 'contact', 'Contact Us');
});

app.get('/login', (req, res) => {
  renderPage(res, 'login', 'login', 'Login');
});

app.get('/register', (req, res) => {
  renderPage(res, 'register', 'register', 'Register');
});

app.get('/checkout', (req, res) => {
  renderPage(res, 'checkout', 'checkout', 'Checkout');
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
