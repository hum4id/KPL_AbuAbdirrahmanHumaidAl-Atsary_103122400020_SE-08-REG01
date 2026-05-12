// Contoh hitung karakter untuk Generics TP.
const str = "Bar bar Bar";

/**
 * @param {string} str - Teks input
 * @param {string} tipe - "semua" atau "huruf"
 */
function hitung(str, tipe) {
  let total = 0;

  for (const karakter of str) {
    if (tipe === "huruf") {
      if (karakter === " ") {
        continue;
      }

      total += 1;
      continue;
    }

    if (tipe === "semua") {
      total += 1;
    }
  }

  return total;
}

console.log(hitung(str, "semua"));
console.log(hitung(str, "huruf"));

hitung(str, "huruf");
