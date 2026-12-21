const crypto = require('crypto');

function hash(password, salt = crypto.randomBytes(16).toString('hex')) {
  return `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
}

function verify(password, stored) {
  const [salt] = stored.split(':');
  const actual = Buffer.from(hash(password, salt));
  const expected = Buffer.from(stored);
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

module.exports = { hash, verify };
