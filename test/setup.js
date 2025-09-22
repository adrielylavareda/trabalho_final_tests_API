// Limpa o store antes de cada teste
const store = require('../src/data/store');

beforeEach(() => {
  store.users.length = 0;
  store.items.length = 0;
});
