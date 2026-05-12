require("dotenv").config({ quiet: true });

const formatterTanggal = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const formatterAngka = new Intl.NumberFormat("id-ID", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatRupiah(nominal) {
  return `Rp${new Intl.NumberFormat("id-ID").format(nominal)}`;
}

function formatKurs(nominalRupiah, rate, prefix, suffix = "") {
  const hasil = Number((nominalRupiah * rate).toFixed(2));
  return `${prefix}${formatterAngka.format(hasil)}${suffix}`;
}

async function ambilKurs(nominalRupiah) {
  try {
    const response = await fetch(process.env.BASE_API, {
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Permintaan data kurs gagal");
    }

    const data = await response.json();
    const tanggal = formatterTanggal.format(new Date(data.date));
    const kursCNH = formatKurs(nominalRupiah, data.idr.cnh, "CNH ");
    const kursEUR = formatKurs(nominalRupiah, data.idr.eur, "", " €");

    console.log(
      `Kurs ${formatRupiah(nominalRupiah)} pada ${tanggal} adalah ${kursCNH} dan ${kursEUR}`,
    );
  } catch (error) {
    console.error("Error:", error.message);
  }
}

const daftarNominal = [25000, 50000, 100000];

(async () => {
  for (const nominal of daftarNominal) {
    await ambilKurs(nominal);
  }
})();
