/**
 * <video-player> — Wrapper de YouTube IFrame con control programático.
 *
 * Propiedades (JS):
 *   .loadVideo(videoId, startSeconds?)  — Carga un video de YouTube.
 *   .seekTo(seconds)                    — Salta a un timestamp.
 *
 * Usa la YouTube IFrame Player API para control.
 */
export class VideoPlayer extends HTMLElement {
  #player = null;
  #currentVideoId = null;
  #ready = false;
  #pendingSeek = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.render();
  }

  connectedCallback() {
    this.#ensureYTApi();
  }

  /** Inyecta el script de la YouTube IFrame API si no existe aún */
  #ensureYTApi() {
    if (window.YT && window.YT.Player) {
      return;
    }
    if (document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      return;
    }
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
  }

  /**
   * Carga un video de YouTube.
   * @param {string} videoId
   * @param {number} [startSeconds=0]
   */
  loadVideo(videoId, startSeconds = 0) {
    this.#currentVideoId = videoId;

    const container = this.shadowRoot.getElementById("player-container");
    container.innerHTML = "";

    // Crear div para el player
    const playerDiv = document.createElement("div");
    playerDiv.id = "yt-player";
    container.appendChild(playerDiv);

    this.#ready = false;

    const initPlayer = () => {
      this.#player = new window.YT.Player(
        this.shadowRoot.getElementById("yt-player"),
        {
          videoId,
          playerVars: {
            start: Math.floor(startSeconds),
            autoplay: 0,
            modestbranding: 1,
            rel: 0,
            fs: 1,
          },
          events: {
            onReady: () => {
              this.#ready = true;
              if (this.#pendingSeek !== null) {
                this.#player.seekTo(this.#pendingSeek, true);
                this.#pendingSeek = null;
              }
            },
          },
        }
      );
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      // Esperar a que se cargue la API
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };
      this.#ensureYTApi();
    }
  }

  /**
   * Salta a un segundo específico.
   * @param {number} seconds
   */
  seekTo(seconds) {
    if (this.#ready && this.#player && this.#player.seekTo) {
      this.#player.seekTo(seconds, true);
    } else {
      this.#pendingSeek = seconds;
    }
  }

  render() {
    this.shadowRoot.innerHTML = /* html */ `
      <style>
        :host {
          display: block;
          width: 100%;
        }

        .player-wrapper {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%; /* 16:9 */
          background: #000;
          overflow: hidden;
        }

        .player-wrapper :is(iframe, div#yt-player) {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }

        .empty-state {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          color: var(--text-muted, #64748b);
          font-size: 14px;
          font-family: 'Inter', system-ui, sans-serif;
        }
      </style>

      <div class="player-wrapper">
        <div id="player-container">
          <div class="empty-state">Selecciona un tema para ver el video</div>
        </div>
      </div>
    `;
  }
}

customElements.define("video-player", VideoPlayer);
