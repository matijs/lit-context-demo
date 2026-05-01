import { LitElement, css, html } from "lit";

const closeEvent = new Event("acme:close", { bubbles: true, composed: true });

customElements.define(
  "acme-action-bar",
  class extends LitElement {
    #internals;

    static properties = {
      open: { type: Boolean },
    };

    static styles = css`
      :host(:not(:state(visible))) {
        display: none;
      }

      :host(:state(visible)) {
        display: block;
        padding: 2rem;
      }

      .action-bar {
        background-color: navy;
        border-radius: 0.375rem;
        color: white;
        column-gap: 1rem;
        display: flex;
        justify-content: space-between;
        padding-inline: 1rem;
        padding-block: 0.5rem;
      }
    `;

    constructor() {
      super();
      this.#internals = this.attachInternals();
      this.open = false;
    }

    updated(changed) {
      if (changed.has("open")) {
        if (this.open) {
          this.#internals.states.add("visible");
        } else {
          this.#internals.states.delete("visible");
        }
      }
    }

    #handleClick() {
      this.dispatchEvent(closeEvent);
    }

    render() {
      return html`
        <div class="action-bar">
          <span>42 items selected</span>
          <button type="button" @click=${this.#handleClick}>Close</button>
        </div>
      `;
    }
  }
);
