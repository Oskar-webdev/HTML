const page = document.querySelector('html');
const modeButton = document.querySelector('.mode');

function toggleMode() {
  // dodaje klasę dark, a gdy już jest, usuwa ją
  page.classList.toggle('dark');
  // po toggle klasa jest już zmieniona, więc sprawdzamy nowy stan
  if (page.classList.contains('dark')) {
    modeButton.textContent = 'Light mode';
  } else {
    modeButton.textContent = 'Dark mode';
  }
}

modeButton.addEventListener('click', toggleMode);
