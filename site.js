/* Put the public phone number here, e.g. "(317) 555-0100". Leave blank to hide it. */
window.FRESHTRACK_PHONE = "";
window.FRESHTRACK_EMAIL = "hello@freshtrackstores.com";

(function () {
  var phone = (window.FRESHTRACK_PHONE || "").trim();
  var nodes = document.querySelectorAll("[data-phone]");
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    if (!phone) {
      el.hidden = true;
      continue;
    }
    el.hidden = false;
    var digits = phone.replace(/[^\d+]/g, "");
    if (el.tagName === "A") {
      el.href = "tel:" + digits;
      el.textContent = phone;
    } else {
      el.textContent = phone;
    }
  }
})();
