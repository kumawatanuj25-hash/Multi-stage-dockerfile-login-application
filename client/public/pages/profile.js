api.me()
  .then((me) => {
    $('rows').replaceChildren(
      row(['Name', me.name]),
      row(['Username', me.username]),
      row(['Session ends', new Date(me.expiresAt).toLocaleString()]),
    );
  })
  .catch(showError);
