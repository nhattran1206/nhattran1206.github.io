// Home page: the mail icon shows the email address and copies it.
const mail = document.getElementById('mail');
if (mail) {
  const text = mail.querySelector('span');
  const address = 'minhnhattrangb@gmail.com';
  mail.addEventListener('click', async () => {
    text.hidden = false;
    try {
      await navigator.clipboard.writeText(address);
      text.textContent = address + ' (copied)';
    } catch {
      text.textContent = address;
    }
    setTimeout(() => { text.textContent = address; }, 1800);
  });
}

// Projects page: category buttons and search work together.
const list = document.getElementById('project-list');
if (list) {
  const cards = [...list.children];
  const buttons = [...document.querySelectorAll('.filters button')];
  const search = document.getElementById('project-search');
  let type = '';

  const update = () => {
    const words = search.value.trim().toLowerCase();
    let shown = 0;
    for (const card of cards) {
      const match = (!type || card.dataset.type === type) && card.textContent.toLowerCase().includes(words);
      card.hidden = !match;
      if (match) shown += 1;
    }
    document.getElementById('project-count').textContent = shown === 1 ? '1 project' : `${shown} projects`;
    document.getElementById('no-projects').hidden = shown > 0;
  };

  for (const button of buttons) {
    const own = button.dataset.type;
    button.querySelector('span').textContent = cards.filter((c) => !own || c.dataset.type === own).length;
    button.addEventListener('click', () => {
      type = own;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      update();
    });
  }
  search.addEventListener('input', update);
  update();
}
