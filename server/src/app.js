const express = require('express');
const cors = require('cors');
const { corsOrigins } = require('./config/env');

const app = express();

app.use(cors({ origin: corsOrigins }));
app.use(express.json());

app.use('/api/health', require('./routes/health'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/data', require('./routes/data'));
app.use('/api/stats', require('./routes/stats'));

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Internal server error' : err.message });
});

module.exports = app;
