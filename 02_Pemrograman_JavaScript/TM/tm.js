function fizzBuzz(daftarAngka) {
  if (!Array.isArray(daftarAngka)) {
    return "Input tidak valid";
  }

  const hasil = daftarAngka.map((angka) => {
    if (angka === 0 || angka % 14 === 0) {
      return "FizzBuzz";
    }

    if (angka % 2 === 0) {
      return "Fizz";
    }

    if (angka % 7 === 0) {
      return "Buzz";
    }

    return String(angka);
  });

  const angkaBiasa = daftarAngka.filter(
    (angka) => angka !== 0 && angka % 2 !== 0 && angka % 7 !== 0,
  );
  const pemisah = angkaBiasa.every((angka) => angka > 1) ? " " : ", ";

  return hasil.join(pemisah);
}

module.exports = fizzBuzz;