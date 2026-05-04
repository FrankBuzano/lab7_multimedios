/**
 * <topic-viewer> — Panel principal de contenido.
 *
 * Muestra el video, título, descripción, highlights y capítulos
 * del tema seleccionado.
 *
 * Propiedades (JS):
 *   .topic — Objeto tema completo.
 */
import "./video-player.js";
import "./highlight-list.js";
import "./chapter-card.js";

export class TopicViewer extends HTMLElement {
  /** @type {import('../data/courses.js').Tema | null} */
  #topic = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.render();
  }

  /** @param {import('../data/courses.js').Tema} data */
  set topic(data) {
    this.#topic = data;
    this.render();
    // Load video after render
    if (data) {
      requestAnimationFrame(() => {
        const player = this.shadowRoot.querySelector("video-player");
        if (player) player.loadVideo(data.videoId);
      });
    }
  }

  get topic() {
    return this.#topic;
  }

  connectedCallback() {
    // Listen for seek-to events from highlight lists
    this.shadowRoot.addEventListener("seek-to", (e) => {
      const player = this.shadowRoot.querySelector("video-player");
      if (player) player.seekTo(e.detail.seconds);
    });

    // Listen for play-chapter events from chapter cards
    this.shadowRoot.addEventListener("play-chapter", (e) => {
      const player = this.shadowRoot.querySelector("video-player");
      if (player) player.loadVideo(e.detail.videoId);
    });
  }

  render() {
    const topic = this.#topic;

    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: block;
          overflow-y: auto;
          background: var(--bg-base, #0a0a12);
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          gap: 16px;
          color: var(--text-muted, #64748b);
          padding: 48px;
          text-align: center;
        }

        .empty-icon {
          font-size: 56px;
          opacity: 0.5;
        }

        .empty-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-secondary, #94a3b8);
        }

        .empty-desc {
          font-size: 14px;
          max-width: 360px;
          line-height: 1.6;
        }

        .content {
          max-width: 900px;
          margin: 0 auto;
          padding: 16px 16px 32px;
          animation: fadeIn 300ms ease;
        }

        @media (min-width: 768px) {
          .content {
            padding: 24px 32px 64px;
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .topic-header {
          margin-top: 20px;
          margin-bottom: 24px;
        }

        .topic-emoji {
          font-size: 32px;
          margin-bottom: 8px;
        }

        .topic-title {
          font-size: 20px;
          font-weight: 800;
          color: var(--text-primary, #e2e8f0);
          letter-spacing: -0.5px;
          margin-bottom: 8px;
        }

        @media (min-width: 768px) {
          .topic-title {
            font-size: 24px;
          }
        }

        .topic-desc {
          font-size: 14px;
          color: var(--text-secondary, #94a3b8);
          line-height: 1.6;
          max-width: 660px;
        }

        .section-title {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: var(--text-muted, #64748b);
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .section-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border-subtle, #1e1e32);
        }

        .highlights-section {
          margin-bottom: 32px;
        }

        .chapters-section {
          margin-bottom: 32px;
        }

        .chapters-grid {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .section-badge {
          background: linear-gradient(135deg, #6366f1, #ec4899);
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 3px;
          letter-spacing: 0.5px;
        }
      </style>

      ${
        !topic
          ? /* html */ `
              <div class="empty-state">
                <div class="empty-icon">🎮</div>
                <div class="empty-title">Selecciona un tema</div>
                <div class="empty-desc">
                  Haz click en cualquiera de los cubos del Skill Tree para
                  explorar su contenido, videos y highlights.
                </div>
              </div>
            `
          : /* html */ `
              <div class="content">
                <video-player></video-player>

                <div class="topic-header">
                  <div class="topic-emoji">${topic.emoji}</div>
                  <h1 class="topic-title">${topic.nombre}</h1>
                  <p class="topic-desc">${topic.descripcion}</p>
                </div>

                <div class="highlights-section">
                  <div class="section-title">
                    <span>Highlights</span>
                    <span class="section-badge">${topic.highlights.length}</span>
                  </div>
                  <highlight-list></highlight-list>
                </div>

                ${
                  topic.capitulos && topic.capitulos.length > 0
                    ? /* html */ `
                        <div class="chapters-section">
                          <div class="section-title">
                            <span>Capítulos</span>
                            <span class="section-badge">${topic.capitulos.length}</span>
                          </div>
                          <div class="chapters-grid" id="chapters-grid"></div>
                        </div>
                      `
                    : ""
                }
              </div>
            `
      }
    `;

    if (!topic) return;

    // Set highlights
    const hl = this.shadowRoot.querySelector("highlight-list");
    if (hl) hl.highlights = topic.highlights;

    // Set chapters
    if (topic.capitulos && topic.capitulos.length > 0) {
      const chaptersGrid = this.shadowRoot.getElementById("chapters-grid");
      topic.capitulos.forEach((cap) => {
        const card = document.createElement("chapter-card");
        card.chapter = cap;
        chaptersGrid.appendChild(card);
      });
    }

    // Re-bind event listeners since innerHTML was replaced
    this.shadowRoot.addEventListener("seek-to", (e) => {
      const player = this.shadowRoot.querySelector("video-player");
      if (player) player.seekTo(e.detail.seconds);
    });

    this.shadowRoot.addEventListener("play-chapter", (e) => {
      const player = this.shadowRoot.querySelector("video-player");
      if (player) player.loadVideo(e.detail.videoId);
    });
  }
}

customElements.define("topic-viewer", TopicViewer);
