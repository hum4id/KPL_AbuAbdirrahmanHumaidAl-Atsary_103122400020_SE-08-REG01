# Tugas Pendahuluan: API Design

**Nama:** Abu Abdirrahman Humaid Al-Atsary  
**NIM:** 103122400020  
**Kelas:** SE-08-REG01

## Program/Kode

Tersedia di [index.js](./index.js)

## Output

![Output dari Tugas Pendahuluan](./image.png)
![Output Endpoint](./image-output.png)

## 📝 Jawaban Tugas Pendahuluan

Aplikasi ini dibuat dengan **Express.js** dan didukung **swagger-jsdoc** serta **swagger-ui-express** untuk menampilkan menu makanan secara dinamis.

Tugas pendahuluan ini berisi API menu makanan sederhana yang dibungkus Swagger UI supaya dokumentasinya gampang dibaca dan diuji.

1. **Route dinamis**: `/menu/:category` dipakai untuk mengambil menu berdasarkan kategori.
2. **Respons server**: jika kategori tersedia, server mengirim JSON; jika tidak, server mengembalikan `404`.
3. **Swagger UI**: endpoint `/docs` menampilkan dokumentasi interaktif yang bisa dicoba langsung.