const f = async () => {
  const n = 5000000;
  const tries = 50;
  const daftar = [];
  for (let i = 0; i < n; i++) {
    daftar.push(i);
  }

  let totalWaktu = 0;
  for (let i = 0; i < tries; i++) {
    const posisi = Math.floor(Math.random() * n);
    const mulai = new Date();
    daftar.splice(posisi, 1); // UNCOMMENT FOR OPTION A
    // daftar.splice(posisi, 0, -1); // UNCOMMENT FOR OPTION B
    const selisih = new Date().getTime() - mulai.getTime();
    totalWaktu += selisih;
    daftar.push(-2); // UNCOMMENT FOR OPTION A, to keep it of size n
    // daftar.pop(); // UNCOMMENT FOR OPTION B, to keep it of size n
  }
  console.log(
    "untuk array dengan ukuran",
    n,
    "rata-rata waktu dari",
    tries,
    "kali splice adalah:",
    totalWaktu / tries,
  );
};
f();
