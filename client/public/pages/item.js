const id = new URLSearchParams(location.search).get('id');
const form = $('edit-form');

async function load() {
  try {
    const item = await api.getItem(id);
    $('heading').textContent = `Item #${item.id}`;
    for (const key of ['name', 'category', 'price']) form.elements.namedItem(key).value = item[key];
    form.hidden = false;
  } catch (err) {
    showError(err);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  $('error').textContent = '';
  $('message').textContent = '';
  try {
    await api.updateItem(id, itemFromForm(form));
    $('message').textContent = 'Saved';
  } catch (err) {
    showError(err);
  }
});

load();
