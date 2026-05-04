/**
 * <skill-sidebar> — Sidebar izquierdo con el grid de habilidades.
 *
 * Propiedades (JS):
 *   .course       — Datos del curso completo.
 *   .activeTopicId — ID del tema actualmente seleccionado.
 */
import "./phase-group.js";

export class SkillSidebar extends HTMLElement {
  /** @type {import('../data/courses.js').Curso | null} */
  #course = null;
  #activeTopicId = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  /** @param {import('../data/courses.js').Curso} data */
  set course(data) {
    this.#course = data;
    this.render();
  }

  get course() {
    return this.#course;
  }

  set activeTopicId(id) {
    this.#activeTopicId = id;
    const groups = this.shadowRoot.querySelectorAll("phase-group");
    groups.forEach((g) => (g.activeTopicId = id));
  }

  render() {
    if (!this.#course) return;

    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: flex;
          flex-direction: column;
          background: var(--bg-surface, #111119);
          overflow: hidden;
        }

        .sidebar-header {
          padding: 16px 16px 12px;
          border-bottom: 1px solid var(--border-subtle, #1e1e32);
        }

        .sidebar-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: var(--text-muted, #64748b);
          margin-bottom: 4px;
        }

        .sidebar-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary, #e2e8f0);
        }

        .phases {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
        }
      </style>

      <div class="sidebar-header">
        <div class="sidebar-label">Skill Tree</div>
        <div class="sidebar-title">${this.#course.nombre}</div>
      </div>
      <div class="phases"></div>
    `;

    const container = this.shadowRoot.querySelector(".phases");

    this.#course.fases.forEach((fase) => {
      const group = document.createElement("phase-group");
      group.phase = fase;
      if (this.#activeTopicId) group.activeTopicId = this.#activeTopicId;
      container.appendChild(group);
    });
  }
}

customElements.define("skill-sidebar", SkillSidebar);
