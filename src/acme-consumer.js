import { LitElement, html } from "lit";
import { ContextConsumer } from "@lit/context";
import { context } from "./context.js";

customElements.define(
  "acme-consumer",
  class extends LitElement {
    #consumer = new ContextConsumer(this, { context, subscribe: true });

    render() {
      return html`
        <acme-action-bar ?open=${this.#consumer.value.open}></acme-action-bar>
      `;
    }
  }
);
