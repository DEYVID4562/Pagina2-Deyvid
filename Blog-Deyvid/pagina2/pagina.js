const botones = document.querySelectorAll(".boton");
const modal = document.getElementById("modal");
const tituloModal = document.getElementById("titulo-modal");
const verDocumento = document.getElementById("verDocumento");
const descargarDocumento = document.getElementById("descargarDocumento");
const verGithub = document.getElementById("verGithub");
const cerrarModal = document.getElementById("cerrarModal");

// Aquí defines manualmente el enlace de GitHub por semana
const enlacesGithub = {
  1: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana01",
  2: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana02",
  3: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana03",
  4: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana04",
  5: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana05",
  6: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana06",
  7: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana07",
  8: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana08",
  9: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana09",
  10: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana10",
  11: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana11",
  12: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana12",
  13: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana13",
  14: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana14",
  15: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana15",
  16: "https://github.com/DEYVID4562/Pagina2-Deyvid/tree/main/semana16"
};


botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const semana = boton.dataset.semana;
    const rutaPDF = `../Documento/semana ${semana}/semana${semana}.pdf`;


    tituloModal.textContent = `Semana ${semana}`;
    verDocumento.href = rutaPDF;
    descargarDocumento.href = rutaPDF;

    // Mostrar enlace de GitHub si está definido, si no, desactiva el botón
    if (enlacesGithub[semana]) {
      verGithub.style.display = "inline-block";
      verGithub.href = enlacesGithub[semana];
    } else {
      verGithub.style.display = "none"; // Oculta el botón si no hay enlace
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
