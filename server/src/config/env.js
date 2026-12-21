const path = require('path');
const root = path.resolve(__dirname, '..', '..');

require('dotenv').config({ path: path.join(root, '.env'), quiet: true });

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and set it.`);
  }
  return value;
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  jwtSecret: required('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  corsOrigins: required('CORS_ORIGIN').split(',').map((o) => o.trim()),
  dataDir: path.resolve(root, process.env.DATA_DIR || './data'),
};
