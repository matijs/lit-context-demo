import { LitElement, html, nothing } from "lit";
import { ContextConsumer } from "@lit/context";
import { context } from "./context.js";

const openEvent = new Event("acme:open", { bubbles: true, composed: true });

customElements.define(
  "acme-open-button",
  class extends LitElement {
    #consumer = new ContextConsumer(this, { context, subscribe: true });

    #handleClick() {
      this.dispatchEvent(openEvent);
    }

    render() {
      return this.#consumer.value.open
        ? nothing
        : html`
            <button type="button" @click=${this.#handleClick}>Open</button>
          `;
    }
  }
);
