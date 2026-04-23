const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "YOUR_PASSWORD",
    database: "vulnapp"
});

db.connect(err => {
    if (err) throw err;
    console.log("Database connected");
});

app.get('/', (req, res) => {
    res.send(`
        <h1>Vulnerable App</h1>
        <a href="/login">Login</a><br>
        <a href="/search">Search</a><br>
        <a href="/upload">Upload</a>
    `);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
