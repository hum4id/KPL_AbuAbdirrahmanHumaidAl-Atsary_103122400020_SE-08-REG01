export function hitungHuruf(teks) {
  const huruf = teks.match(/[a-zA-Z]/g);
  return huruf ? huruf.length : 0;
}

export function hitungKata(teks) {
  const teksBersih = teks.trim();
  if (!teksBersih) return 0;

  return teksBersih.split(/\s+/).filter(Boolean).length;
}