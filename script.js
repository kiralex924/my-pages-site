document.getElementById('btn').addEventListener('click', () => {
  const el = document.getElementById('log');
  el.textContent = 'JS работает! Время: ' + new Date().toLocaleString();
});