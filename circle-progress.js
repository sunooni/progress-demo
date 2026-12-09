class CircleProgress extends HTMLElement {
  static observedAttributes = ['value', 'label'];

  #ring;

  constructor() {
    super();

    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('./circle-progress.css', import.meta.url).href;

    this.#ring = document.createElement('div');
    this.#ring.className = 'ring';
    this.#ring.setAttribute('role', 'progressbar');
    this.#ring.setAttribute('aria-valuemin', '0');
    this.#ring.setAttribute('aria-valuemax', '100');

    const shadow = this.attachShadow({ mode: 'open' });
    shadow.append(stylesheet, this.#ring);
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
