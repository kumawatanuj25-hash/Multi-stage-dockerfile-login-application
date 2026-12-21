async function checkHealth() {
  $('health').textContent = 'Checking...';
  try {
    const h = await api.health();
    $('health').textContent = `${h.status} | ${h.environment} | uptime ${h.uptime}s`;
  } catch (err) {
    $('health').textContent = `API unreachable: ${err.message}`;
  }
}

async function loadStats() {
  try {
    const stats = await api.stats();
    $('totals').textContent = `${stats.totalItems} items, total price ${stats.totalValue}`;
    $('rows').replaceChildren(...Object.entries(stats.categories).map(row));
  } catch (err) {
    $('totals').textContent = '';
    showError(err);
  }
}

$('health-btn').addEventListener('click', checkHealth);
checkHealth();
loadStats();
