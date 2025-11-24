// src/selectTest.js

// Lista de tests disponibles (RUTA RELATIVA DESDE index.html)
const TESTS = [
  "tests/Nanotoxicologia2025/Nanotoxicologia2025.html",
  "tests/Plantilla/Plantilla.html",
];

// Convierte "tests/test1/test1.html" -> "test1"
function fileToLabel(path) {
  const parts = path.split("/");
  const fileName = parts[parts.length - 1];  // test1.html
  return fileName.replace(/\.html$/i, "");   // test1
}

document.addEventListener("DOMContentLoaded", () => {
  const listContainer = document.getElementById("test-list");
  if (!listContainer) return;

  TESTS.forEach((testPath) => {
    const link = document.createElement("a");

    // Enlace directo al HTML del test
    link.href = testPath;

    // texto visible
    link.textContent = fileToLabel(testPath);
    link.className = "test-link";

    listContainer.appendChild(link);
  });
});
