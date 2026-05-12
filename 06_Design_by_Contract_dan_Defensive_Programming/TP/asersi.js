const teks = "Bar bar Bar";

function hitungKarakter(input, mode) {
  let total = 0;

  for (const karakter of input) {
    if (mode === "huruf") {
      if (karakter === " ") {
        continue;
      }

      total += 1;
      continue;
    }

    if (mode === "semua") {
      total += 1;
    }
  }

  return total;
}

console.log(hitungKarakter(teks, "semua"));
console.log(hitungKarakter(teks, "huruf"));

hitungKarakter(teks, "huruf");
