const port=4002;
const express=require('express');
const app=express();
const mongoose=require('mongoose');

mongoose.connect('mongodb+srv://alanxavi777:232884@cluster0.pkaomie.mongodb.net/Quiz');

const db=mongoose.connection;
db.on('error', (error)=> console.error(error));
db.once('open', () => console.log('System connected to MongoDb Database'));
app.use(express.json());

const permissionRoutes = require('./routes/permissionroutes');
app.use('/permission', permissionRoutes);
// Serve static frontend files
app.use(express.static('public'));

// Products routes (total de productos)
const productRoutes = require('./routes/productroutes');
app.use('/products', productRoutes);
app.listen(port, ()=> console.log(`Server started on port ${port}`));
module.exports = app;

