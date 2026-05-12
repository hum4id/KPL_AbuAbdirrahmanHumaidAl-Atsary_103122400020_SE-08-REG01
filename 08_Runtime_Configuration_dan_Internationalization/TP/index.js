const hariIni = new Date();
hariIni.setDate(hariIni.getDate() - 1);

const formatter = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

console.log(formatter.format(hariIni));
