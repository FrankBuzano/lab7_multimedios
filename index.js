/**
 * index.js — Orquestador principal de la aplicación.
 *
 * Importa los datos del curso, registra los componentes y
 * conecta la comunicación entre el sidebar y el visor de contenido.
 */
import { cursos } from "./data/courses.js";
import "./components/app-header.js";
import "./components/skill-sidebar.js";
import "./components/topic-viewer.js";

function init() {
  const curso = cursos[0];

  // ── Header ──
  const header = document.querySelector("app-header");
  header.setAttribute("course-name", curso.nombre);

  // ── Sidebar ──
  const sidebar = document.querySelector("skill-sidebar");
  sidebar.course = curso;

  // ── Viewer ──
  const viewer = document.querySelector("topic-viewer");

  // ── Comunicación ──
  document.addEventListener("topic-selected", (e) => {
    const topic = e.detail;
    viewer.topic = topic;
    sidebar.activeTopicId = topic.id;
  });
}

// Esperar a que el DOM esté listo
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
