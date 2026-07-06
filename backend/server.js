require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

connectDB();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/assets', require('./routes/assets'));
app.use('/api/investments', require('./routes/investments'));
app.use('/api/transactions', require('./routes/transactions'));
app.use('/api/capital-calls', require('./routes/capitalCalls'));
app.use('/api/cash-flows', require('./routes/cashFlows'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/reports', require('./routes/reports'));
app.use('/api/family-offices', require('./routes/familyOffices'));

app.get('/', (req, res) => {
  res.send('Meridian Wealth API is running!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
