// Shared by every page: login guard, navigation bar and small helpers.
const $ = (id) => document.getElementById(id);
const session = JSON.parse(sessionStorage.getItem('session') || 'null');
const onLoginPage = document.title === 'Login';

if (!session && !onLoginPage) location.replace('index.html');

function logout() {
  sessionStorage.removeItem('session');
  location.replace('index.html');
}

function showError(err) {
  if (err.status === 401) return logout();
  $('error').textContent = err.message;
}

// textContent keeps data from the API from being read as HTML.
function row(cells) {
  const tr = document.createElement('tr');
  for (const cell of cells) {
    const td = document.createElement('td');
    if (cell instanceof Node) td.append(cell);
    else td.textContent = cell;
    tr.append(td);
  }
  return tr;
}

function itemFromForm(form) {
  const value = (name) => form.elements.namedItem(name).value;
  return { name: value('name'), category: value('category'), price: Number(value('price')) };
}

if (session && !onLoginPage) {
  const links = [['dashboard', 'Dashboard'], ['items', 'Items'], ['profile', 'Profile']];
  for (const [page, label] of links) {
    const a = document.createElement('a');
    a.href = `${page}.html`;
    a.textContent = label;
    if (document.title === label) a.className = 'active';
    $('nav').append(a);
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Logout';
  button.addEventListener('click', logout);
  $('nav').append(button);
}
