(function () {
  var P = window.PORTO || {};
  var waText = encodeURIComponent("Halo " + (P.nama || "") + ", saya mau konsultasi pembuatan website untuk usaha saya.");
  var waUrl = "https://wa.me/" + (P.whatsapp || "") + "?text=" + waText;

  // Isi teks dari config
  document.querySelectorAll("[data-fill]").forEach(function (el) {
    var v = P[el.getAttribute("data-fill")];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-fill-kota]").forEach(function (el) {
    if (P.kota) el.textContent = " di " + P.kota;
  });
  document.querySelectorAll("[data-fill-href]").forEach(function (el) {
    var v = P[el.getAttribute("data-fill-href")];
    if (v) el.href = v;
  });
  if (P.nama) document.title = P.nama + " · Jasa pembuatan website untuk UMKM";

  // Semua tombol WhatsApp
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = waUrl;
    el.target = "_blank";
    el.rel = "noopener";
  });

  // Link sosial di bagian akhir
  var socials = document.querySelector("[data-socials]");
  if (socials) {
    var items = [];
    if (P.instagram) items.push(["Instagram", "https://instagram.com/" + P.instagram]);
    if (P.email) items.push([P.email, "mailto:" + P.email]);
    if (P.github) items.push(["GitHub", "https://github.com/" + P.github]);
    items.forEach(function (it) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.textContent = it[0];
      a.href = it[1];
      if (it[1].indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; }
      li.appendChild(a);
      socials.appendChild(li);
    });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Slider sebelum / sesudah
  var compare = document.querySelector(".compare");
  var range = document.querySelector(".compare__range");
  if (compare && range) {
    var set = function (v) { compare.style.setProperty("--pos", v + "%"); };
    range.addEventListener("input", function () { set(range.value); });
    set(range.value);

    // Satu gerakan pembuka: slider bergeser sekali untuk menunjukkan bahwa ia bisa digeser.
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      var start = null, touched = false;
      range.addEventListener("pointerdown", function () { touched = true; });
      range.addEventListener("keydown", function () { touched = true; });
      var frames = [[0, 55], [500, 80], [1100, 25], [1700, 55]];
      var tick = function (t) {
        if (touched) return;
        if (!start) start = t;
        var e = t - start - 600;
        if (e < 0) return requestAnimationFrame(tick);
        for (var i = 1; i < frames.length; i++) {
          if (e <= frames[i][0]) {
            var a = frames[i - 1], b = frames[i];
            var k = (e - a[0]) / (b[0] - a[0]);
            k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            var v = a[1] + (b[1] - a[1]) * k;
            range.value = v; set(v);
            return requestAnimationFrame(tick);
          }
        }
        range.value = 55; set(55);
      };
      requestAnimationFrame(tick);
    }
  }
})();
