/**
 * <app-header> — Cabecera de la aplicación.
 *
 * @property {string} courseName — Nombre del curso a mostrar.
 */
export class AppHeader extends HTMLElement {
  static get observedAttributes() {
    return ["course-name"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const name = this.getAttribute("course-name") || "Plataforma de Cursos";

    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 24px;
          background: var(--bg-surface, #111119);
          border-bottom: 1px solid var(--border-subtle, #1e1e32);
          height: var(--header-height, 56px);
          z-index: 10;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #6366f1, #ec4899);
          border-radius: 6px;
          display: grid;
          place-items: center;
          font-size: 16px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -1px;
        }

        .logo-text {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary, #e2e8f0);
          letter-spacing: -0.3px;
        }

        .separator {
          width: 1px;
          height: 20px;
          background: var(--border-default, #2a2a44);
        }

        .course-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary, #94a3b8);
        }
      </style>

      <div class="logo">
        <div class="logo-icon">SK</div>
        <span class="logo-text">SkillGrid</span>
      </div>
      <div class="separator"></div>
      <span class="course-name">${name}</span>
    `;
  }
}

customElements.define("app-header", AppHeader);
