require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');

const port = process.env.DB_PORT || 4002;
const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://alanxavi777:232884@cluster0.pkaomie.mongodb.net/Quiz';

app.use(cors());
app.use(express.json());

mongoose.connect(mongoUri).catch(err => console.error('Mongo connect error:', err));
const db = mongoose.connection;
db.on('error', (error) => console.error(error));
db.once('open', () => console.log('DB server connected to MongoDb Database'));

const productRoutes = require('./routes/productroutes');
app.use('/products', productRoutes);

app.listen(port, () => console.log(`DB server started on port ${port}`));

module.exports = app;
