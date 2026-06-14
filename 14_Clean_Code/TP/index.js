async function ambilDataProduk(productId, token) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${productId}`,
      {
        headers: { Authorization: token },
      },
    );

    if (!response.ok) {
      throw new Error("Gagal mengambil data produk");
    }

    const data = await response.json();

    return {
      id: data.id,
      nama: data.title,
      tersedia: data.completed ? "Tersedia" : "Habis",
    };
  } catch (error) {
    console.error("Error saat fetch:", error);
    return null;
  }
}

function tampilkanInfoProduk({ id, nama, tersedia }) {
  const kontainer = document.getElementById("infoProduk");
  kontainer.innerHTML = "";

  const judul = document.createElement("h3");
  judul.textContent = `Produk #${id}: ${nama}`;

  const statusEl = document.createElement("p");
  statusEl.textContent = `Status: ${tersedia}`;

  kontainer.append(judul, statusEl);
}

function pasangListenerModal({ id, tersedia }, token) {
  const modal = document.getElementById("modalProduk");
  const tombolTutup = modal.querySelector(".tutup");
  const tombolBeli = document.getElementById("tombolBeli");

  tombolTutup.onclick = () => {
    modal.style.display = "none";
  };

  if (tersedia === "Habis") {
    tombolBeli.style.display = "none";
  } else {
    tombolBeli.style.display = "block";
    tombolBeli.onclick = () => beliProduk(id, token);
  }
}

async function tampilkanModalProduk(productId, token) {
  const produk = await ambilDataProduk(productId, token);

  if (produk) {
    tampilkanInfoProduk(produk);
    pasangListenerModal(produk, token);

    const modal = document.getElementById("modalProduk");
    modal.style.display = "block";
  }
}
