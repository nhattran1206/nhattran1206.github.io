// "Copy email" button in the footer.
{
  const btn = document.getElementById('copy-email');
  if (btn) btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('minhnhattrangb@gmail.com');
      btn.textContent = 'Email copied';
    } catch {
      btn.textContent = 'Select the address above to copy';
    }
    setTimeout(() => { btn.textContent = 'Copy email'; }, 2000);
  });
}
