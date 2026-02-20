const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Koneksyon sa WAMP MySQL mo
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Ito ang default sa WAMP
    password: '',      // Biasanya blanko ang password sa WAMP
    database: 'va_startup_db' // Siguraduhing ginawa mo ito sa phpMyAdmin
});

db.connect((err) => {
    if (err) {
        console.error('Mali ang koneksyon sa MySQL:', err.message);
        return;
    }
    console.log('Panalo! Connected na tayo sa MySQL ng WAMP, pre.');
});

// Test link para makita kung buhay ang server
app.get('/', (req, res) => {
    res.send('Buhay na ang backend ng startup ni Ate!');
});

app.listen(5000, () => {
    console.log('Server is running on http://localhost:5000');
});