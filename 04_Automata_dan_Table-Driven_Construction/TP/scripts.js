const editorElement = document.getElementById("editor-kecil");
const totalElement = document.getElementById("hf");
const lowerElement = document.getElementById("hk");
const upperElement = document.getElementById("hb");
const upperButton = document.getElementById("huruf-besar");
const lowerButton = document.getElementById("huruf-kecil");
const darkButton = document.getElementById("tombol-gelap");
const lightButton = document.getElementById("tombol-terang");

const html = document.documentElement;

function updateCounts(text) {
  let total = 0;
  let upper = 0;
  let lower = 0;

  for (const char of text) {
    if (/\s/.test(char)) {
      continue;
    }

    total += 1;
    if (/[A-Z]/.test(char)) {
      upper += 1;
    }
    if (/[a-z]/.test(char)) {
      lower += 1;
    }
  }

  totalElement.textContent = total;
  upperElement.textContent = upper;
  lowerElement.textContent = lower;
}

darkButton.addEventListener("click", () => {
  html.classList.add("mode-gelap");
});

lightButton.addEventListener("click", () => {
  html.classList.remove("mode-gelap");
});

upperButton.addEventListener("click", () => {
  editorElement.value = editorElement.value.toUpperCase();
  updateCounts(editorElement.value);
});

lowerButton.addEventListener("click", () => {
  editorElement.value = editorElement.value.toLowerCase();
  updateCounts(editorElement.value);
});

editorElement.addEventListener("input", (event) => {
  updateCounts(event.target.value);
});