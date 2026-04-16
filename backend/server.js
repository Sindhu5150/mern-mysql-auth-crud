const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const verifyToken = require('./middleware/authMiddleware');

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/items', require('./routes/itemRoutes'));

app.get('/', (req, res) => {
  res.send('API running');
});

app.get('/test', verifyToken, (req, res) => {
  res.json({ msg: 'Token works', user: req.user });
});

app.listen(5000, () => console.log('Server running on port 5000'));