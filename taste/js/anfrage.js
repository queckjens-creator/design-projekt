// Sends the enquiry form (#anfrage) to Wix Forms through the site's /js/wix/ layer.
// The page's own check (assets/system.js) runs first and shows its messages in the page's language;
// only a form that passed it is handed to the store. The page's controls map onto the schema's
// fields in order; a select's option value is the index of the schema's choice.
// If the layer cannot load, nothing here runs and the form falls back to its mailto action.
import { createFormStore, FORM_ERROR } from "/js/wix/form-store.js";

const FORM_ID = "30651c04-afe7-4a6a-bfed-ada7aa6bdb83";
const formEl = document.querySelector("#anfrage form.form");

if (formEl) {
  const status = formEl.querySelector("[data-form-status]");
  const button = formEl.querySelector('[type="submit"]');
  const say = (t) => { if (status) status.textContent = t || ""; };
  const controls = [...formEl.elements].filter((el) => el.matches("input, select, textarea"));
  const store = createFormStore({ formId: FORM_ID });
  store.start();

  const ready = () => {
    const s = store.getState();
    return s.form && !s.closed && s.form.fields.length >= controls.length ? s : null;
  };

  formEl.addEventListener("submit", async (e) => {
    if (e.defaultPrevented) return;          // the page's check found something to fix
    const s = ready();
    if (!s) return;                           // schema not there: let the mailto fallback send it
    e.preventDefault();
    const values = {};
    s.form.fields.forEach((f, i) => {
      const el = controls[i];
      if (!el) return;
      if (el.matches("select")) {
        const c = f.choices && f.choices[Number(el.value)];
        values[f.target] = el.value === "" || !c ? "" : c.value;
      } else values[f.target] = el.value.trim();
    });
    store.setValues((prev) => Object.assign({}, prev, values));
    const wait = setTimeout(() => say(formEl.dataset.sending || "…"), 300);
    if (button) { button.disabled = true; button.setAttribute("aria-busy", "true"); }
    let out = false;
    try { out = await store.submit(); } catch { out = false; }
    clearTimeout(wait);
    if (button) { button.disabled = false; button.removeAttribute("aria-busy"); }
    if (out) {
      formEl.reset();
      store.reset();
      say(formEl.dataset.sent);
    } else {
      const err = store.getState().errors;
      if (err && Object.keys(err).length) console.warn("Wix Forms", err[FORM_ERROR] || err);
      say(formEl.dataset.failed);
    }
  });
}
