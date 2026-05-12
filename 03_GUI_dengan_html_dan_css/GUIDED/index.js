// Editor guided 03 dengan pengubah huruf dan tema.
const editorElement = document.getElementById("editor-kecil");
const charCountElement = document.getElementById("hf"); 
const uppercaseCountElement = document.getElementById("hb");
const lowercaseCountElement = document.getElementById("hk");
const btnParagraf = document.getElementById("huruf-paragraf");

function hitungHuruf(event) {
  const text = event.target.value;
  const chr = text.split("");   let jmlHurufSejati = 0;
  let jmlHurufBesar = 0;
  let jmlHurufKecil = 0;


  const spasi = /\s/;
  const besar = /[A-Z]/;
  const kecil = /[a-z]/;

  chr.forEach((char) => {
    if (spasi.test(char)) return; 

    if (besar.test(char)) jmlHurufBesar++;
    if (kecil.test(char)) jmlHurufKecil++;
    jmlHurufSejati++;
  });

  charCountElement.textContent = jmlHurufSejati;
  uppercaseCountElement.textContent = jmlHurufBesar; 
  lowercaseCountElement.textContent = jmlHurufKecil;  
}

editorElement.addEventListener("input", hitungHuruf); 


btnParagraf.addEventListener("click", function () {
  let text = editorElement.value.toLowerCase(); 
  if (text.length > 0) {
    text = text.charAt(0).toUpperCase() + text.slice(1);
    editorElement.value = text;
    editorElement.dispatchEvent(new Event("input")); 
  }
});