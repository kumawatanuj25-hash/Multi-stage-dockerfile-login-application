const $ = (id) => document.getElementById(id);

let session = JSON.parse(sessionStorage.getItem('session') || 'null');

function render() {
  $('login-card').hidden = Boolean(session);
  $('data-card').hidden = !session;
  if (session) $('welcome').textContent = `Welcome, ${session.user.name}`;
}

function logout(message = '') {
  session = null;
  sessionStorage.removeItem('session');
  $('rows').replaceChildren();
  $('data-error').textContent = '';
  $('login-error').textContent = message;
  render();
}

async function checkHealth() {
  $('health').textContent = 'Checking...';
  try {
    const h = await api.health();
    $('health').textContent = `${h.status} | ${h.environment} | uptime ${h.uptime}s`;
  } catch (err) {
    $('health').textContent = `API unreachable: ${err.message}`;
  }
}

$('health-btn').addEventListener('click', checkHealth);

$('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  $('login-error').textContent = '';
  const form = event.target;
  try {
    session = await api.login(form.username.value, form.password.value);
    sessionStorage.setItem('session', JSON.stringify(session));
    form.reset();
    render();
  } catch (err) {
    $('login-error').textContent = err.message;
  }
});

$('data-btn').addEventListener('click', async () => {
  $('data-error').textContent = '';
  try {
    const { items } = await api.getData(session.token);
    $('rows').replaceChildren(...items.map((item) => {
      const tr = document.createElement('tr');
      for (const value of [item.id, item.name, item.category, item.price]) {
        const td = document.createElement('td');
        td.textContent = value;
        tr.append(td);
      }
      return tr;
    }));
  } catch (err) {
    if (err.status === 401) logout('Session expired, please log in again');
    else $('data-error').textContent = err.message;
  }
});

$('logout-btn').addEventListener('click', () => logout());

render();
checkHealth();
