const express = require('express');
const app = express();
const db = require('./db');
const bodyParser = require('body-parser');
const Person = require('./models/Person');
const MenuItem = require('./models/MenuItem');

app.use(bodyParser.json());

const personRoutes = require('./routes/PersonRoutes');
app.use('/person', personRoutes);


const menuRoutes = require('./routes/MenuRoutes');
app.use('/menu', menuRoutes);


app.listen(4000, () => {
    console.log('Listening on port 4000');
})