// Business-rules server: serves frontend and exposes calculation endpoint only
require('dotenv').config();
const express = require('express');
const app = express();

const port = process.env.PORT || 4003;

app.use(express.json());

const businessRoutes = require('./routes/businessroutes');
app.use('/', businessRoutes);

// Serve static frontend files (UI will fetch catalog from DB server)
app.use(express.static('public'));

app.listen(port, () => console.log(`Business server started on port ${port}`));
module.exports = app;

