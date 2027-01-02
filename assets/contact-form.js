/* Panchangika contact form (30 Dec 2026).
   FOUNDER: paste your Web3Forms access key between the two quotes on the next line. Change nothing else. */
var WEB3FORMS_ACCESS_KEY = "50f724ee-306e-4691-aec5-c1a6d62741c0";

(function () {
  var f = document.getElementById("pk-contact"), off = document.getElementById("pk-contact-off");
  var key = WEB3FORMS_ACCESS_KEY.trim();
  if (!f || !key || !window.fetch) return;   // no key yet: the page keeps showing the email address
  f.hidden = false;
  if (off) off.hidden = true;
  var say = document.getElementById("pk-say"), btn = f.querySelector("button");
  function v(n) { return f.elements[n].value.trim(); }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (btn.disabled) return;
    if (!v("name") || !v("message")) { say.textContent = f.getAttribute("data-fill"); return; }
    var data = { access_key: key, subject: "Message from panchangika.in", from_name: "Panchangika website",
                 name: v("name"), message: v("message"), page: location.pathname };
    if (v("email")) data.email = v("email");
    if (v("phone")) data.phone = v("phone");
    if (f.elements.botcheck.checked) data.botcheck = true;
    btn.disabled = true;
    say.textContent = f.getAttribute("data-sending");
    var stop = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (stop) stop.abort(); }, 20000);
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data),
      signal: stop ? stop.signal : undefined
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || j.success !== true) throw new Error("not sent"); });
    }).then(function () {
      f.reset();
      say.textContent = f.getAttribute("data-thanks");
    }).catch(function () {
      say.textContent = f.getAttribute("data-error");   // what was typed stays in the boxes
    }).then(function () {
      clearTimeout(timer);
      btn.disabled = false;
    });
  });
})();
