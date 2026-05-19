# Tugas Mandiri: Library Construct

**Nama:** Abu Abdirrahman Humaid Al-Atsary  
**NIM:** 103122400020  
**Kelas:** SE-08-REG01

## Program/Kode

* Main entry point: [index.js](./testmath/index.js)
* Modul pangkat: [lib/pangkat.js](./lib/pangkat.js)
* Modul bulat: [lib/bulat.js](./lib/bulat.js)
* Modul kuadrat: [lib/kuadrat.js](./lib/kuadrat.js)

## Output

![Output dari Tugas Mandiri](./image.png)

## 📝 Jawaban Tugas Mandiri

Tugas ini menunjukkan cara membuat package Node.js lokal yang isinya dipisah per fungsi. Pustaka bernama `libr` dipakai dari proyek lain lewat dependency `file:`.

1. **Struktur modul**: setiap operasi matematika ditempatkan di file tersendiri di folder `lib`.
2. **Satu pintu ekspor**: `index.js` menjadi penghubung agar consumer cukup mengimpor dari satu titik.
3. **Paket lokal**: metadata package dibuat supaya project testing bisa memakai pustaka tanpa publish ke registry.