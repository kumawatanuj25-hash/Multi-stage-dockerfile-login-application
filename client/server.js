const path = require('path');
const express = require('express');

require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });

const port = Number(process.env.PORT) || 8080;
const apiUrl = process.env.API_URL;
if (!apiUrl) {
  throw new Error('Missing environment variable API_URL. Copy .env.example to .env and set it.');
}

const app = express();

// Hands the env value to the browser at runtime, so no build step is needed.
app.get('/config.js', (req, res) => {
  res.type('application/javascript').send(`window.APP_CONFIG = ${JSON.stringify({ apiUrl })};`);
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, (err) => {
  if (err) throw err;
  console.log(`Client running on http://localhost:${port} (API: ${apiUrl})`);
});
