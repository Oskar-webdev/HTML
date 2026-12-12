// const: stała, nie da się jej przypisać drugi raz
const text = 'Tom has a cat';
// let: zmienna, można jej przypisać nową wartość
let count = 0;
count = count + 1;
// kilka wartości po przecinku: konsola wypisuje je ze spacją
console.log(text, count); // → Tom has a cat 1

// w apostrofach jest tekst, bez apostrofów liczba
const a = '2';
const b = 3;
// typeof podaje typ wartości: string (tekst) albo number (liczba)
console.log(typeof a, typeof b); // → string number
// plus skleja tekst z liczbą: wynik to tekst '23'
console.log(a + b); // → 23
// Number zamienia tekst na liczbę, więc plus dodaje
console.log(Number(a) + b); // → 5
// gwiazdka zawsze mnoży, więc sama zamienia tekst '2' na liczbę
console.log(a * b); // → 6
// + liczy się od lewej: najpierw tekst + 2 daje tekst, potem dokleja się 1
console.log('Total: ' + 2 + 1); // → Total: 21

// funkcja to nazwany kawałek kodu; return oddaje wynik
function double(x) {
  return x * 2;
}
console.log(double(4)); // → 8

// if wykonuje pierwszą gałąź, gdy warunek jest prawdziwy, a else drugą
if (count > 0) {
  console.log('count is positive'); // → count is positive
} else {
  console.log('count is zero');
}
