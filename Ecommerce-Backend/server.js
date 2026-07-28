var express = require('express');
var bodyParser = require('body-parser');
var cors = require('cors');
require('dotenv').config();

var productRoutes = require('./Routes/productRoute');
var cartRoutes = require('./Routes/cartRoute');
var profileRoutes = require('./Routes/profileRoute');
var authRoutes = require('./Routes/authRoute');
var orderRoutes = require('./Routes/orderRoute');

var app = express();
app.use(bodyParser.urlencoded({extended:true}));
app.use(cors());
app.use(bodyParser.json())

app.use('/api/auth',authRoutes);
app.use('/api/product',productRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/profile',profileRoutes);
app.use('/api/order',orderRoutes);

const PORT = process.env.PORT;

app.listen(PORT,()=>{
    console.log("Server listening on port "+PORT);
});