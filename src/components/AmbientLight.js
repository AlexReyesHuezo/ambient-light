const styles = new CSSStyleSheet();
styles.replaceSync(/* css for ambient light component */`
  :host {
  
  }
`);

class AmbientLight extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.adoptedStyleSheets.push(styles);
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.setHTMLUnsafe(/* html for ambient light component */`
      <div class="container">
        <slot></slot>
      </div>
    `);
  }
}

customElements.define("ambient-light", AmbientLight);