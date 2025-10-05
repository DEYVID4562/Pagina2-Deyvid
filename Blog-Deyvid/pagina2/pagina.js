const botones = document.querySelectorAll(".boton");
const modal = document.getElementById("modal");
const tituloModal = document.getElementById("titulo-modal");
const verDocumento = document.getElementById("verDocumento");
const descargarDocumento = document.getElementById("descargarDocumento");
const verGithub = document.getElementById("verGithub");
const cerrarModal = document.getElementById("cerrarModal");

// Enlaces GitHub actualizados con espacios codificados (%20)
const enlacesGithub = {
  1: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%201",
  2: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%202",
  3: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%203",
  4: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%204",
  5: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%205",
  6: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%206",
  7: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%207",
  8: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%208",
  9: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%209",
  10: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2010",
  11: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2011",
  12: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2012",
  13: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2013",
  14: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2014",
  15: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2015",
  16: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/Blog-Deyvid/Documento/semana%2016"
};

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const semana = boton.dataset.semana;
    const rutaPDF = `../Documento/semana ${semana}/semana${semana}.pdf`;

    tituloModal.textContent = `Semana ${semana}`;
    verDocumento.href = rutaPDF;
    descargarDocumento.href = rutaPDF;

    if (enlacesGithub[semana]) {
      verGithub.style.display = "inline-block";
      verGithub.href = enlacesGithub[semana];
    } else {
      verGithub.style.display = "none";
    }

    modal.style.display = "flex";
  });
});

cerrarModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
