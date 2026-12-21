if (session) location.replace('dashboard.html');

$('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  $('error').textContent = '';
  const { username, password } = event.target;
  try {
    sessionStorage.setItem('session', JSON.stringify(await api.login(username.value, password.value)));
    location.replace('dashboard.html');
  } catch (err) {
    $('error').textContent = err.message;
  }
});
