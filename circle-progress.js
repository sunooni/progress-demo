const styles = `
  :host {
    display: inline-block;
    width: 120px;
    height: 120px;
  }

  :host([hidden]) {
    display: none;
  }

  .ring {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    mask-image: radial-gradient(
      circle closest-side,
      transparent calc(100% - 10px),
      black calc(100% - 9px),
      black calc(100% - 1px),
      transparent 100%
    );
  }

  :host([animated]) .ring {
    animation: rotate 1.4s linear infinite;
  }

  @keyframes rotate {
    to { transform: rotate(1turn); }
  }
`;

class CircleProgress extends HTMLElement {
  static observedAttributes = ['value', 'label'];

  #ring;

  constructor() {
    super();

    const style = document.createElement('style');
    style.textContent = styles;

    this.#ring = document.createElement('div');
    this.#ring.className = 'ring';
    this.#ring.setAttribute('role', 'progressbar');
    this.#ring.setAttribute('aria-valuemin', '0');
    this.#ring.setAttribute('aria-valuemax', '100');

    const shadow = this.attachShadow({ mode: 'open' });
    shadow.append(style, this.#ring);
    this.#render();
  }

  get value() {
    const number = Number(this.getAttribute('value'));
    if (!Number.isFinite(number)) return 0;

    return Math.min(100, Math.max(0, number));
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
    this.#ring.style.backgroundImage = `conic-gradient(#005bff ${value}%, #eaf0f3 0)`;
    this.#ring.setAttribute('aria-valuenow', value);
    this.#ring.setAttribute('aria-label', this.getAttribute('label') || 'Progress');
  }
}

customElements.define('circle-progress', CircleProgress);
