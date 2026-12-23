// Fills both pages with the details from config.js and adds the call/WhatsApp buttons.
const get = (path) => path.split(".").reduce((o, k) => o?.[k], SITE) ?? "";
document.querySelectorAll("[data-text]").forEach((el) => (el.textContent = get(el.dataset.text)));
document.querySelectorAll("[data-src]").forEach((el) => (el.src = get(el.dataset.src)));
const links = {
  tel: "tel:" + SITE.phone,
  wa: "https://wa.me/" + SITE.whatsapp,
  mail: "mailto:" + SITE.email,
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.name + ", " + SITE.address),
};
document.querySelectorAll("[data-link]").forEach((el) => (el.href = links[el.dataset.link]));
document.title += " | " + SITE.name;

document.body.insertAdjacentHTML("beforeend", `
<div class="float">
  <a class="wa" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="1.8" d="M3 21l1.6-4.700A8.500 8.500 0 1 1 8 19.500z"/><path fill="#fff" d="M9 7.500l1.500-.3 1 2.400-.9 1a7 7 0 0 0 3 3l1-.9 2.300 1.100-.3 1.500c-.5 1-2 1.300-3.500.7a11 11 0 0 1-4.800-4.700c-.6-1.500-.3-3 .7-3.800z"/></svg>
  </a>
  <a class="call" href="tel:${SITE.phone}" aria-label="Call us">
    <svg viewBox="0 0 24 24"><path fill="#fff" d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200c.3-.3.700-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.400-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.3 0 .7-.2 1z"/></svg>
  </a>
</div>`);
