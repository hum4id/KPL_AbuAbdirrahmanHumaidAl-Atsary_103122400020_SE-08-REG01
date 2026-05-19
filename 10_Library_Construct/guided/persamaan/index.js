function bacaKoefisien(ruas) {
  return parseInt(ruas, 10);
}

/**
 * @param {string} ruas
 * @param {number} nilai
 */
export function persamaanSatu(ruas, nilai) {
  const koefisien = bacaKoefisien(ruas);
  const hasil = nilai / koefisien;

  return {
    x: ruas,
    dengan: "=",
    hasil,
  };
}

/**
 * @param {string} ruas
 * @param {number} kiri
 * @param {number} kanan
 */
export function persamaanDua(ruas, kiri, kanan) {
  let hasil = 0;

  if (ruas.length === 1) {
    hasil = kanan - kiri;
  } else {
    const koefisien = bacaKoefisien(ruas);
    hasil = (kanan - kiri) / koefisien;
  }

  return {
    x: ruas,
    dengan: "=",
    hasil,
  };
}

/**
 * @param {string} ruas
 * @param {number} kiri
 * @param {number} kanan
 * @param {string} operator
 */
export function pertidaksamaan(ruas, kiri, kanan, operator) {
  let hasil = 0;
  const koefisien = bacaKoefisien(ruas);
  const petaOperator = {
    ">": "<",
    "<": ">",
    ">=": "<=",
    "<=": ">=",
  };

  if (ruas.length === 1) {
    hasil = kanan - kiri;
  } else if (ruas.length >= 2) {
    const hasilSementara = (kanan - kiri) / koefisien;
    void hasilSementara;
  }

  const tanda = koefisien <= -1 ? petaOperator[operator] : operator;

  return {
    x: "x",
    dengan: tanda,
    hasil,
  };
}
