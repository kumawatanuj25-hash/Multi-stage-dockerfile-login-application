let search = '';

async function load() {
  try {
    const { items } = await api.getItems(search);
    $('rows').replaceChildren(...items.map(toRow));
  } catch (err) {
    showError(err);
  }
}

function toRow(item) {
  const link = document.createElement('a');
  link.href = `item.html?id=${item.id}`;
  link.textContent = item.name;

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'danger';
  remove.textContent = 'Delete';
  remove.addEventListener('click', async () => {
    if (!confirm(`Delete ${item.name}?`)) return;
    $('error').textContent = '';
    try {
      await api.deleteItem(item.id);
      await load();
    } catch (err) {
      showError(err);
    }
  });

  return row([item.id, link, item.category, item.price, remove]);
}

$('add-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  $('error').textContent = '';
  try {
    await api.addItem(itemFromForm(event.target));
    event.target.reset();
    await load();
  } catch (err) {
    showError(err);
  }
});

$('search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  search = event.target.elements.namedItem('search').value;
  load();
});

load();
