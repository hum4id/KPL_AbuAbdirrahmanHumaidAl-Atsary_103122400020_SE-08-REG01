const editorElement = document.getElementById("editor-kecil");
const totalElement = document.getElementById("hf");
const upperElement = document.getElementById("hb");
const lowerElement = document.getElementById("hk");
const upperButton = document.getElementById("huruf-besar");
const lowerButton = document.getElementById("huruf-kecil");
const modePanel = document.getElementById("mode-div");

const theme = {
  current: "light",
  apply(nextTheme) {
    if (nextTheme === this.current) {
      return;
    }

    const html = document.documentElement;
    html.classList.remove(`${this.current}-mode`);
    editorElement.classList.remove(`form-${this.current}-mode`);

    this.current = nextTheme;
    html.classList.add(`${nextTheme}-mode`);
    editorElement.classList.add(`form-${nextTheme}-mode`);
  },
};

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

modePanel.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  theme.apply(button.value);
});

editorElement.addEventListener("input", (event) => {
  updateCounts(event.target.value);
});

upperButton.addEventListener("click", () => {
  editorElement.value = editorElement.value.toUpperCase();
  updateCounts(editorElement.value);
});

lowerButton.addEventListener("click", () => {
  editorElement.value = editorElement.value.toLowerCase();
  updateCounts(editorElement.value);
});
