// Perkalian bilangan positif dalam array.
const angka = [2, 0, 26, 28, -2];

function kaliBilanganPositif(daftar) {
  return daftar.reduce((hasil, nilai) => {
    if (nilai > 0) {
      return hasil * nilai;
    }

    return hasil;
  }, 1);
}

console.log(kaliBilanganPositif(angka));
