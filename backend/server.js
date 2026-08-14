require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

app.use('/api/auth', require('./routes/auth'));
app.use('/api/incomes', require('./routes/income'));
app.use('/api/expenses', require('./routes/expense'));

app.listen(4000, () => console.log('Server listening on 4000'));
