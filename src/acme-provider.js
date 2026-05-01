import { LitElement, html, nothing } from "lit";
import { context } from "./context.js";
import { ContextProvider } from "@lit/context";

customElements.define(
  "acme-provider",
  class extends LitElement {
    #provider = new ContextProvider(this, {
      context,
      initialValue: { open: false },
    });

    #handleClose() {
      this.#provider.setValue({ open: false });
    }

    #handleOpen() {
      this.#provider.setValue({ open: true });
    }

    render() {
      return html`
        <div @acme:close=${this.#handleClose} @acme:open=${this.#handleOpen}>
          <slot></slot>
        </div>
      `;
    }
  }
);
