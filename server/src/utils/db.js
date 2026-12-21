const fs = require('fs/promises');
const path = require('path');
const { dataDir } = require('../config/env');

const file = (collection) => path.join(dataDir, `${collection}.json`);

async function read(collection) {
  return JSON.parse(await fs.readFile(file(collection), 'utf8'));
}

// Writes are queued so two requests cannot overwrite each other's changes.
let queue = Promise.resolve();

function update(collection, change) {
  const run = queue.then(async () => {
    const rows = await read(collection);
    const result = change(rows);
    const temp = `${file(collection)}.tmp`;
    await fs.writeFile(temp, `${JSON.stringify(rows, null, 2)}\n`);
    await fs.rename(temp, file(collection));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

module.exports = { read, update };
