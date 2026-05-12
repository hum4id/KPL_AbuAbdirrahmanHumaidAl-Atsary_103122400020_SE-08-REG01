// Contoh FizzBuzz numerik untuk Generics guided.
/**
 *
 * @param {String} input Dertan string
 * @returns {String} Dertan string yang ada FizzBuzz
 */

function fizzBuzz(input) {
  const angka = input.split(" ").map((item) => Number(item));

  const hasil = [];
  for (const nilai of angka) {
    let token = "";

    if (nilai % 3 === 0) {
      token += "Fizz";
    }
    if (nilai % 5 === 0) {
      token += "Buzz";
    }

    hasil.push(token || nilai);
  }

  return hasil.join(" ");
}

console.log(fizzBuzz("1 2 3 4 5 6 7 8 9 10"));
