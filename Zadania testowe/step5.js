const aInput = document.querySelector('#a');
const bInput = document.querySelector('#b');
const doubleInput = document.querySelector('#double');
const sumText = document.querySelector('.sum');

function showSum() {
  // value to zawsze tekst; Number robi z niego liczbę, a z pustego pola 0
  const a = Number(aInput.value);
  const b = Number(bInput.value);
  let sum = a + b;
  // checked jest true, gdy pole wyboru jest zaznaczone
  if (doubleInput.checked) {
    sum = sum * 2;
  }
  // || jest prawdziwe, gdy choć jeden warunek jest prawdziwy
  if (a < 0 || b < 0) {
    sumText.textContent = 'Only numbers from 0 up.';
  } else {
    sumText.textContent = 'Sum: ' + sum;
  }
}

// input zachodzi przy każdej zmianie pola, także przy zaznaczeniu pola wyboru
aInput.addEventListener('input', showSum);
bInput.addEventListener('input', showSum);
doubleInput.addEventListener('input', showSum);
