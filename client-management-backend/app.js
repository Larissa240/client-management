require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const clientRoutes = require('./routes/client.routes');
app.use('/api/clients', clientRoutes);

module.exports = app;
