// Contoh precondition dan postcondition sederhana.
function bagi(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Salah tipe data. Harus bilangan bulat");
  }

  if (b === 0) {
    throw new Error("Tidak boleh dibagi dengan 0");
  }

  const hasil = a / b;
  return hasil * b === a ? hasil : hasil;
}

try {
  console.log(bagi(10, 0));
} catch (error) {
  console.error(error.message);
}
