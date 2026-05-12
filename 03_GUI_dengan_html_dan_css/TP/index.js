// Editor TP 03 dengan pengubah huruf dan paragraf.
const editorElement = document.getElementById("editor-kecil");
const charCountElement = document.getElementById("hf");
const uppercaseCountElement = document.getElementById("hb");
const lowercaseCountElement = document.getElementById("hk");
const uppercaseButton = document.getElementById("huruf-besar");
const lowercaseButton = document.getElementById("huruf-kecil");
const btnParagraph = document.getElementById("huruf-paragraf");

editorElement.addEventListener("input", (event) => {
    updateCounts(event.target.value);
});

function updateCounts(text) {
    const textLength = text.length;
    charCountElement.textContent = textLength;

    let uppercaseCount = 0;
    let lowercaseCount = 0;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char >= 'A' && char <= 'Z') {
            uppercaseCount++;
        } else if (char >= 'a' && char <= 'z') {
            lowercaseCount++;
        }
    }

    uppercaseCountElement.textContent = uppercaseCount;
    lowercaseCountElement.textContent = lowercaseCount;
}

uppercaseButton.addEventListener("click", () => {
    editorElement.value = editorElement.value.toUpperCase();
    updateCounts(editorElement.value);
});

lowercaseButton.addEventListener("click", () => {
    editorElement.value = editorElement.value.toLowerCase();
    updateCounts(editorElement.value);
});

btnParagraph.addEventListener("click", () => {
    const sentences = editorElement.value.match(/[^.!?]+[.!?]+/g) || [];
    const formatted = sentences.map(s => s.trim()).join('\n\n');
    editorElement.value = formatted || editorElement.value;
    updateCounts(editorElement.value);
});
