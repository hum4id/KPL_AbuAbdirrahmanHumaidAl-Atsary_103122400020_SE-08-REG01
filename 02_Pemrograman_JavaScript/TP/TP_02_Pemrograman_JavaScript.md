
# Tugas Pendahuluan 02: Pemrograman JavaScript
**Soal**

Kamu sudah menulis fungsi mulOfArray. Ujilah dengan input [2, 0, 26, 28, -2], dengan output yang seharusnya adalah 1456. Jika kamu menemukan bahwa hasilnya berbeda, bisakah kamu memperbaikinya? Jika kamu menemukan bahwa hasilnya sama, bisakah kamu menjelaskan mengapa demikian?

**Kode sumber**

Tersedia di [index.js](./index.js)

**Output**

![Hasil perbaikan fungsi](output.png)
Hasil setelah perbaikan fungsi: `1456`

**Deskripsi Program**

Program ini menghitung hasil perkalian elemen array yang bernilai positif.

Saat diuji dengan input `[2, 0, 26, 28, -2]`, hasil awal berbeda dari yang diharapkan karena angka `0` masih ikut dikalikan.

Perbaikannya adalah mengubah kondisi menjadi `arr[index] > 0` agar angka `0` dan negatif tidak ikut dikalikan:

```javascript
function mulOfArray(arr) {
  let result = 1;
  for (let index = 0; index < arr.length; index++) {
    if (arr[index] > 0) {
      result = result * arr[index];
    }
  }
  return result;
}
```

Dengan input `[2, 0, 26, 28, -2]`, perhitungannya:

`2 × 26 × 28 = 1456`

Jadi setelah perbaikan, output sudah sesuai soal yaitu `1456`.
