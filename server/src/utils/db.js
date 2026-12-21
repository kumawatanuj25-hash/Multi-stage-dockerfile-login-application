const fs = require('fs/promises');
const path = require('path');
const { dataDir } = require('../config/env');

async function read(collection) {
  const text = await fs.readFile(path.join(dataDir, `${collection}.json`), 'utf8');
  return JSON.parse(text);
}

module.exports = { read };
