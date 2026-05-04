/**
 * <chapter-card> — Tarjeta expandible para un capítulo.
 *
 * Propiedades (JS):
 *   .chapter — Objeto capítulo ({ titulo, videoId, duracion, highlights[] })
 *
 * Eventos:
 *   play-chapter — Disparado al hacer click en el botón de reproducir
 *                  (detail: { videoId, highlights })
 */
import "./highlight-list.js";

export class ChapterCard extends HTMLElement {
  /** @type {import('../data/courses.js').Capitulo | null} */
  #chapter = null;
  #expanded = false;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  /** @param {import('../data/courses.js').Capitulo} data */
  set chapter(data) {
    this.#chapter = data;
    this.render();
  }

  get chapter() {
    return this.#chapter;
  }

  #toggle() {
    this.#expanded = !this.#expanded;
    this.render();
  }

  render() {
    if (!this.#chapter) return;
    const { titulo, duracion, highlights, videoId } = this.#chapter;

    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: block;
        }

        .card {
          background: var(--bg-elevated, #1a1a28);
          border: 1px solid var(--border-default, #2a2a44);
          border-left: 3px solid #6366f1;
          border-radius: 4px;
          overflow: hidden;
          transition: border-color var(--transition-normal, 200ms ease);
        }

        .card:hover {
          border-left-color: #ec4899;
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          cursor: pointer;
          user-select: none;
          transition: background var(--transition-fast, 120ms ease);
        }

        .card-header:hover {
          background: var(--bg-hover, #22223a);
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .chevron {
          font-size: 12px;
          color: var(--text-muted, #64748b);
          transition: transform var(--transition-normal, 200ms ease);
          flex-shrink: 0;
        }

        .chevron.open {
          transform: rotate(90deg);
        }

        .chapter-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary, #e2e8f0);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .duration {
          font-size: 11px;
          color: var(--text-muted, #64748b);
          background: var(--bg-surface, #111119);
          padding: 2px 8px;
          border-radius: 3px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .play-btn {
          background: none;
          border: 1px solid var(--border-default, #2a2a44);
          color: #818cf8;
          font-size: 11px;
          font-weight: 600;
          font-family: 'Inter', system-ui, sans-serif;
          padding: 4px 10px;
          border-radius: 3px;
          cursor: pointer;
          transition:
            background var(--transition-fast, 120ms ease),
            color var(--transition-fast, 120ms ease),
            border-color var(--transition-fast, 120ms ease);
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .play-btn:hover {
          background: #6366f122;
          border-color: #6366f1;
          color: #a5b4fc;
        }

        .body {
          max-height: 0;
          overflow: hidden;
          transition: max-height var(--transition-slow, 350ms cubic-bezier(0.4, 0, 0.2, 1));
        }

        .body.open {
          max-height: 600px;
        }

        .body-inner {
          padding: 0 16px 16px;
          border-top: 1px solid var(--border-subtle, #1e1e32);
        }

        .highlights-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--text-muted, #64748b);
          margin: 12px 0 8px;
        }
      </style>

      <div class="card">
        <div class="card-header" id="toggle">
          <div class="header-left">
            <span class="chevron ${this.#expanded ? "open" : ""}">▶</span>
            <span class="chapter-title">${titulo}</span>
          </div>
          <div class="header-right">
            <span class="duration">${duracion}</span>
            <button class="play-btn" id="play-btn">▶ Ver</button>
          </div>
        </div>
        <div class="body ${this.#expanded ? "open" : ""}">
          <div class="body-inner">
            <div class="highlights-label">Highlights</div>
            <highlight-list></highlight-list>
          </div>
        </div>
      </div>
    `;

    // Bind highlight data
    const hl = this.shadowRoot.querySelector("highlight-list");
    if (hl) hl.highlights = highlights;

    // Bind toggle
    this.shadowRoot.getElementById("toggle").addEventListener("click", (e) => {
      // Don't toggle if clicking the play button
      if (e.target.closest("#play-btn")) return;
      this.#toggle();
    });

    // Bind play button
    this.shadowRoot.getElementById("play-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      this.dispatchEvent(
        new CustomEvent("play-chapter", {
          detail: { videoId, highlights },
          bubbles: true,
          composed: true,
        })
      );
    });
  }
}

customElements.define("chapter-card", ChapterCard);
