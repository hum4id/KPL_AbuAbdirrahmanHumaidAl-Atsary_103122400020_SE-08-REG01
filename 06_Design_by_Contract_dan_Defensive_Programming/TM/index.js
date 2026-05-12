// Contoh predikat sederhana untuk bilangan FizzBuzz.
function bukanFizzBuzz(angka) {
  if (!Number.isInteger(angka)) {
    throw new TypeError("Input harus berupa bilangan bulat");
  }

  return angka % 3 !== 0 && angka % 5 !== 0;
}

try {
    console.log(bukanFizzBuzz(1));
    console.log(bukanFizzBuzz(3));
    console.log(bukanFizzBuzz(5));
    console.log(bukanFizzBuzz(30));
    console.log(bukanFizzBuzz(7));

    console.log(bukanFizzBuzz(null));
    console.log(bukanFizzBuzz(NaN));
    console.log(bukanFizzBuzz(Infinity));
} catch (error) {
    console.error(error.name + ": " + error.message);
}
