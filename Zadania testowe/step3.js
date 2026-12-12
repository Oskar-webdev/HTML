const counterText = document.querySelector('.counter');
const addButton = document.querySelector('.add');
let count = 0;

function addOne() {
  count = count + 1;
  // nadpisuje tekst w akapicie; plus skleja napis z liczbą
  counterText.textContent = 'Clicks: ' + count;
  // pierwsze kliknięcie wypisuje 1, następne 2 i 3
  console.log('count:', count); // → count: 1
}

// bez nawiasów: funkcję wywoła przeglądarka przy każdym kliknięciu
addButton.addEventListener('click', addOne);
