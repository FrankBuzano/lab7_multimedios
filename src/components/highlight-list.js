/**
 * <highlight-list> — Lista de highlights con timestamps clickeables.
 *
 * Propiedades (JS):
 *   .highlights — Array de { minuto, titulo, descripcion }
 *
 * Eventos:
 *   seek-to — Disparado al hacer click en un highlight (detail: { seconds })
 */
export class HighlightList extends HTMLElement {
  /** @type {import('../data/courses.js').Highlight[]} */
  #highlights = [];

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  /** @param {import('../data/courses.js').Highlight[]} data */
  set highlights(data) {
    this.#highlights = data || [];
    this.render();
  }

  get highlights() {
    return this.#highlights;
  }

  /**
   * Formatea segundos/minutos a HH:MM:SS o MM:SS
   * @param {number} totalMinutes — Minutos (los datos usan minutos)
   */
  #formatTime(totalMinutes) {
    const totalSeconds = totalMinutes * 60;
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;

    if (h > 0) {
      return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  render() {
    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: block;
        }

        .list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .highlight {
          display: grid;
          grid-template-columns: 64px 1fr;
          gap: 12px;
          align-items: start;
          padding: 10px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition:
            background var(--transition-fast, 120ms ease);
        }

        .highlight:hover {
          background: var(--bg-hover, #22223a);
        }

        .timestamp {
          font-family: 'Inter', monospace;
          font-size: 12px;
          font-weight: 600;
          color: #818cf8;
          padding: 3px 0;
          white-space: nowrap;
          transition: color var(--transition-fast, 120ms ease);
        }

        .highlight:hover .timestamp {
          color: #f472b6;
        }

        .info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary, #e2e8f0);
          line-height: 1.3;
        }

        .desc {
          font-size: 12px;
          color: var(--text-secondary, #94a3b8);
          line-height: 1.4;
        }

        .empty {
          padding: 16px;
          text-align: center;
          color: var(--text-muted, #64748b);
          font-size: 13px;
        }
      </style>

      <div class="list">
        ${
          this.#highlights.length === 0
            ? '<div class="empty">Sin highlights</div>'
            : this.#highlights
                .map(
                  (h, i) => /* html */ `
                  <div class="highlight" data-index="${i}" data-minutes="${h.minuto}" role="button" tabindex="0">
                    <span class="timestamp">${this.#formatTime(h.minuto)}</span>
                    <div class="info">
                      <span class="title">${h.titulo}</span>
                      <span class="desc">${h.descripcion}</span>
                    </div>
                  </div>
                `
                )
                .join("")
        }
      </div>
    `;

    // Bind click events
    this.shadowRoot.querySelectorAll(".highlight").forEach((el) => {
      el.addEventListener("click", () => {
        const minutes = parseFloat(el.dataset.minutes);
        this.dispatchEvent(
          new CustomEvent("seek-to", {
            detail: { seconds: minutes * 60 },
            bubbles: true,
            composed: true,
          })
        );
      });
    });
  }
}

customElements.define("highlight-list", HighlightList);
