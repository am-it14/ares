var express = require('express');
var app = express();

app.set('view engine', 'ejs');

const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

const URL = process.env.BACKEND_URL || 'http://localhost:8000/api';

app.get('/', async function(req, res) {

    try {

        const response = await fetch(URL);

        const data = await response.json();

        console.log(data);

        res.render('index', { data });

    } catch(err) {

        console.log(err);

        res.send(err.message);

    }

});

app.listen(3000, function() {
    console.log('Server running on port 3000');
});