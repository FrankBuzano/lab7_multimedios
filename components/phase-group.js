/**
 * <phase-group> — Grupo de una fase dentro del sidebar.
 *
 * Renderiza el título de la fase y un grid compacto de <skill-node>.
 *
 * Propiedades (JS):
 *   .phase  — Objeto fase ({ nombre, color, temas[] })
 *   .activeTopicId — ID del tema actualmente seleccionado.
 */
import "./skill-node.js";

export class PhaseGroup extends HTMLElement {
  /** @type {import('../data/courses.js').Fase | null} */
  #phase = null;
  #activeTopicId = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  /** @param {import('../data/courses.js').Fase} data */
  set phase(data) {
    this.#phase = data;
    this.render();
  }

  get phase() {
    return this.#phase;
  }

  set activeTopicId(id) {
    this.#activeTopicId = id;
    this.#updateActive();
  }

  #updateActive() {
    const nodes = this.shadowRoot.querySelectorAll("skill-node");
    nodes.forEach((node) => {
      if (node.topic && node.topic.id === this.#activeTopicId) {
        node.setAttribute("active", "");
      } else {
        node.removeAttribute("active");
      }
    });
  }

  render() {
    if (!this.#phase) return;
    const { nombre, color, temas } = this.#phase;

    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: block;
          margin-bottom: 16px;
        }

        .phase-title {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: ${color};
          padding: 0 4px 8px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .phase-title::before {
          content: '';
          width: 8px;
          height: 8px;
          background: ${color};
          border-radius: 2px;
          flex-shrink: 0;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, 56px);
          gap: 3px;
        }
      </style>

      <div class="phase-title">${nombre}</div>
      <div class="grid"></div>
    `;

    const grid = this.shadowRoot.querySelector(".grid");

    temas.forEach((tema) => {
      const node = document.createElement("skill-node");
      node.setAttribute("emoji", tema.emoji);
      node.setAttribute("nombre", tema.nombre);
      node.setAttribute("phase-color", color);
      node.topic = tema;
      if (tema.id === this.#activeTopicId) {
        node.setAttribute("active", "");
      }
      grid.appendChild(node);
    });
  }
}

customElements.define("phase-group", PhaseGroup);
