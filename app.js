(function () {
  var cfg = window.WARUNG, S = window.StatusWarung;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var titik = function (jam) { return jam.replace(":", "."); };
  var root = document.documentElement;

  /* ---------- Status buka/tutup ---------- */
  var data = null, terhubung = false;

  // Titik pada lintasan matahari untuk menit ke-m dalam sehari.
  function titikLangit(m) {
    var a = Math.PI * (1 - m / 1440);
    return [500 + 460 * Math.cos(a), 420 - 370 * Math.sin(a)];
  }

  function tampilkan() {
    var s = S.hitung(data, Date.now());
    var rinci = "";
    if (!s.buka) {
      // "Besok" hanya dijanjikan kalau penutupan memang berakhir malam ini.
      rinci = s.manual ? (data.until ? "Sampai jumpa besok" : "Sampai jumpa lagi") :
        s.segera ? "Bentar lagi buka" :
        s.sebelumBuka ? "Buka hari ini pukul " + titik(cfg.buka) : "Sampai jumpa besok";
    }
    root.dataset.status = s.buka ? "buka" : "tutup";
    root.toggleAttribute("data-segera", s.segera);
    $$("[data-status-judul]").forEach(function (e) { e.textContent = s.buka ? "Buka sekarang" : s.segera ? "Bentar lagi buka" : "Sedang tutup"; });
    $$("[data-status-rinci]").forEach(function (e) { e.textContent = rinci; });
    $(".judul [role=status] [data-status-rinci]").hidden = s.segera; // sudah disebut di judul
    $$("[data-status-catatan]").forEach(function (e) { e.textContent = s.catatan; e.hidden = !s.catatan; });
    $("#sumber").textContent = terhubung ?
      "Status ini diperbarui langsung oleh warung." :
      "Status ini mengikuti jadwal harian. Saat hari libur, jam buka bisa berubah.";
    $("#surya").setAttribute("transform", "translate(" + titikLangit(s.menit).join(" ") + ")");
  }

  (function () {
    var a = titikLangit(S.menit(cfg.buka)), b = titikLangit(S.menit(cfg.tutup));
    $("#rentang").setAttribute("d", "M" + a.join(" ") + "A460 370 0 0 1 " + b.join(" "));
    [[a, cfg.buka, "end", -26], [b, cfg.tutup, "start", 26]].forEach(function (u) {
      var t = document.createElementNS("http://www.w3.org/2000/svg", "text");
      t.setAttribute("x", u[0][0] + u[3]);
      t.setAttribute("y", u[0][1] - 18);
      t.setAttribute("text-anchor", u[2]);
      t.textContent = titik(u[1]);
      $("#ujung").append(t);
    });
  })();
  $$("[data-jam]").forEach(function (e) { e.textContent = titik(cfg.buka) + " – " + titik(cfg.tutup); });

  S.dengarkan(function (d, ok) { data = d; terhubung = ok; tampilkan(); });
  setInterval(tampilkan, 15000);

  /* ---------- WhatsApp ---------- */
  $("[data-wa]").href = "https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent("Halo Soto Ayam Tanjung, ");

  /* ---------- Minuman: dingin / hangat / panas ---------- */
  $$("[name=suhu]").forEach(function (r) {
    r.addEventListener("change", function () {
      $("#gelas").dataset.suhu = r.value;
      $$("#gelas [data-minum]").forEach(function (e) {
        e.textContent = r.value === "dingin" ? "Es " + e.dataset.minum : e.dataset.minum + " " + r.value;
      });
    });
  });

  /* ---------- Salin alamat & bagikan ---------- */
  function kabari(teks) {
    var t = $("#kabar");
    t.textContent = teks;
    t.classList.add("tampil");
    clearTimeout(kabari.t);
    kabari.t = setTimeout(function () { t.classList.remove("tampil"); }, 2500);
  }
  function salin(teks, sukses) {
    if (!navigator.clipboard) { kabari("Browser ini tidak bisa menyalin otomatis"); return; }
    navigator.clipboard.writeText(teks).then(
      function () { kabari(sukses); },
      function () { kabari("Gagal menyalin, coba salin manual"); });
  }
  $("#salin").addEventListener("click", function () {
    salin($("#alamat").textContent.replace(/\s+/g, " ").trim(), "Alamat tersalin");
  });
  $("#bagikan").addEventListener("click", function () {
    var url = location.href.split("#")[0];
    if (navigator.share) navigator.share({ title: document.title, url: url }).catch(function () {});
    else salin(url, "Tautan tersalin");
  });

  /* ---------- Galeri: muncul sendiri setelah foto diisi di config.js ---------- */
  if (cfg.foto.length) {
    cfg.foto.forEach(function (f) {
      var fig = document.createElement("figure"), img = new Image(), cap = document.createElement("figcaption");
      img.loading = "lazy";
      img.src = f.file;
      img.alt = f.judul;
      cap.textContent = f.judul;
      fig.append(img, cap);
      $("#galeri .foto").append(fig);
    });
    $("#galeri").hidden = false;
  }

  /* ---------- Tandai menu navigasi yang sedang dilihat ---------- */
  var tautan = $$(".nav-link");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      tautan.forEach(function (a) {
        if (a.hash === "#" + e.target.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id], .panggung").forEach(function (s) { io.observe(s); });
})();
