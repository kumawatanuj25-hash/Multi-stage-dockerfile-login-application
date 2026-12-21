const app = require('./app');
const { port, nodeEnv } = require('./config/env');

app.listen(port, (err) => {
  if (err) throw err;
  console.log(`API (${nodeEnv}) running on http://localhost:${port}`);
});
