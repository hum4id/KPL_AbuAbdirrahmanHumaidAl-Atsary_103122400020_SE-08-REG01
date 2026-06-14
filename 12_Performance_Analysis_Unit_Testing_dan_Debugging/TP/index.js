function main() {
  const items = ["Apel", 7, "Mangga", 3.14, false];

  for (let i = 0; i < items.length; i++) {
    const result = prosesItem(items[i]);
    console.log(`Item ${i + 1}: ${items[i]} -> ${result}`);
  }
}

function prosesItem(item) {
  const teks = item.toString().toUpperCase();
  const angka = parseFloat(teks);
  if (!isNaN(angka) && String(angka) === teks) {
    return `Angka: ${angka * 3}`;
  }
  return `Teks: ${teks} (${teks.length} karakter)`;
}

main();
