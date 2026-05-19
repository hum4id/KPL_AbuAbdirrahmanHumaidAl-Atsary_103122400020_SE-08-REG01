# Tugas Mandiri: API Design

**Nama:** Abu Abdirrahman Humaid Al-Atsary  
**NIM:** 103122400020  
**Kelas:** SE-08-REG01

## Program/Kode

Tersedia di [index.js](./index.js) dan [swagger.js](./swagger.js)

## Output

![Output dari Tugas Mandiri](./img-swg.png)
![Output Endpoint](./img.png)

## 📝 Jawaban Tugas Mandiri

Bagian ini menampilkan API tebak angka dengan Swagger UI, sehingga dokumentasi dan hasil uji endpoint bisa dibuka dari browser yang sama.

Tugas mandiri ini memakai **Node.js**, **Express.js**, dan paket Swagger untuk membuat API yang bisa diuji langsung. Penyusunan file dibuat modular supaya server dan dokumentasinya tetap mudah dirawat.

1. **Endpoint utama**: `/tebak` memproses nama pemain dan angka yang ditebak.
2. **Logika angka rahasia**: nilai nama dijumlahkan dari kode ASCII lalu diubah menjadi angka 1 sampai 100.
3. **Swagger UI**: halaman `/docs` digunakan untuk melihat spesifikasi API dan mencoba request tanpa aplikasi tambahan.