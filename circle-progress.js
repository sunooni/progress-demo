const template = document.createElement('template');

template.innerHTML = `
  <style>
    :host {
      display: inline-block;
      inline-size: var(--progress-size, 120px);
      aspect-ratio: 1;
    }

    :host([hidden]) {
      display: none;
    }

    .ring {
      inline-size: 100%;
      block-size: 100%;
      border-radius: 50%;
      background: conic-gradient(
        var(--progress-color, #005bff) var(--fill),
        var(--progress-track, #eaf0f3) 0
      );
      mask-image: radial-gradient(
        circle closest-side,
        transparent calc(100% - var(--progress-thickness, 10px)),
        black calc(100% - var(--progress-thickness, 10px) + 1px),
        black calc(100% - 1px),
        transparent 100%
      );
    }

    @media (prefers-reduced-motion: no-preference) {
      :host([animated]) .ring {
        animation: rotate var(--progress-period, 1.4s) linear infinite;
      }

      :host([hidden]) .ring {
        animation-play-state: paused;
      }
    }

    @keyframes rotate {
      to { transform: rotate(1turn); }
    }
  </style>
  <div class="ring" role="progressbar" aria-valuemin="0" aria-valuemax="100"></div>
`;

class CircleProgress extends HTMLElement {
  static observedAttributes = ['value', 'label'];

  #ring;

  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.append(template.content.cloneNode(true));
    this.#ring = root.querySelector('.ring');
    this.#render();
  }

  get value() {
    const number = Number(this.getAttribute('value'));
    return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : 0;
  }

  set value(number) {
    this.setAttribute('value', number);
  }

  get animated() {
    return this.hasAttribute('animated');
  }

  set animated(enabled) {
    this.toggleAttribute('animated', Boolean(enabled));
  }

  attributeChangedCallback() {
    this.#render();
  }

  #render() {
    const value = this.value;
    this.#ring.style.setProperty('--fill', `${value}%`);
    this.#ring.setAttribute('aria-valuenow', value);
    this.#ring.setAttribute('aria-label', this.getAttribute('label') || 'Progress');
  }
}

customElements.define('circle-progress', CircleProgress);
