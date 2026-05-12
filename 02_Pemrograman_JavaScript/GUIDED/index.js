const kotaTujuan = ["Jakarta", "Bandung", "Surabaya", "Yogyakarta"];

kotaTujuan.push("Pekalongan");
kotaTujuan.pop();
kotaTujuan.unshift("Semarang");
kotaTujuan.shift();

const sisaKota = kotaTujuan.filter((_, indeks) => indeks > 0);

console.log(sisaKota);