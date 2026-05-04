/**
 * <skill-node> — Cubo individual del grid de habilidades.
 *
 * Atributos:
 *   emoji     — Emoji a mostrar dentro del cubo.
 *   nombre    — Nombre del tema (tooltip + accesibilidad).
 *   active    — Si está presente, el nodo se muestra como seleccionado.
 *   phase-color — Color de la fase (para borde activo).
 *
 * Eventos:
 *   topic-selected — Disparado al hacer click (detail: topic data via JS property).
 */
export class SkillNode extends HTMLElement {
  /** @type {import('../data/courses.js').Tema | null} */
  #topicData = null;

  static get observedAttributes() {
    return ["emoji", "nombre", "active", "phase-color"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  /** @param {import('../data/courses.js').Tema} data */
  set topic(data) {
    this.#topicData = data;
  }

  get topic() {
    return this.#topicData;
  }

  connectedCallback() {
    this.render();
    this.shadowRoot.querySelector(".node").addEventListener("click", () => {
      if (!this.#topicData) return;
      this.dispatchEvent(
        new CustomEvent("topic-selected", {
          detail: this.#topicData,
          bubbles: true,
          composed: true,
        })
      );
    });
  }

  attributeChangedCallback() {
    if (this.shadowRoot.innerHTML) this.render();
  }

  render() {
    const emoji = this.getAttribute("emoji") || "?";
    const nombre = this.getAttribute("nombre") || "";
    const isActive = this.hasAttribute("active");
    const phaseColor = this.getAttribute("phase-color") || "#6366f1";

    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: inline-block;
        }

        .node {
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          background: var(--bg-elevated, #1a1a28);
          border: 1.5px solid var(--border-default, #2a2a44);
          border-radius: 0;
          cursor: pointer;
          position: relative;
          transition:
            background var(--transition-fast, 120ms ease),
            border-color var(--transition-fast, 120ms ease),
            box-shadow var(--transition-fast, 120ms ease),
            transform var(--transition-fast, 120ms ease);
          user-select: none;
          font-size: 22px;
          line-height: 1;
        }

        .node:hover {
          background: var(--bg-hover, #22223a);
          border-color: ${phaseColor};
          box-shadow: 0 0 12px ${phaseColor}44;
          transform: scale(1.08);
          z-index: 2;
        }

        .node:active {
          transform: scale(0.95);
        }

        .node.active {
          border-color: ${phaseColor};
          box-shadow:
            0 0 14px ${phaseColor}55,
            inset 0 0 20px ${phaseColor}15;
          background: ${phaseColor}18;
        }

        .node.active::after {
          content: '';
          position: absolute;
          inset: -3px;
          border: 1.5px solid ${phaseColor}88;
          pointer-events: none;
          animation: pulse-border 2s ease-in-out infinite;
        }

        @keyframes pulse-border {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        /* Tooltip */
        .node::before {
          content: attr(data-nombre);
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%) scale(0.9);
          background: #0d0d14ee;
          color: #e2e8f0;
          font-size: 11px;
          font-family: 'Inter', system-ui, sans-serif;
          padding: 4px 8px;
          white-space: nowrap;
          border: 1px solid #2a2a44;
          pointer-events: none;
          opacity: 0;
          transition:
            opacity var(--transition-normal, 200ms ease),
            transform var(--transition-normal, 200ms ease);
          z-index: 100;
        }

        .node:hover::before {
          opacity: 1;
          transform: translateX(-50%) scale(1);
        }
      </style>

      <div class="node ${isActive ? "active" : ""}"
           data-nombre="${nombre}"
           role="button"
           tabindex="0"
           aria-label="${nombre}">
        <span>${emoji}</span>
      </div>
    `;
  }
}

customElements.define("skill-node", SkillNode);
