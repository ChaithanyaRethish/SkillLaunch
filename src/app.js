const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('src/uploads'));

app.get('/', (req, res) => {
  res.send('SkillLaunch Backend Running');
});

module.exports = app;