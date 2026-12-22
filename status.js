// Logika status buka/tutup, dipakai oleh index.html dan kelola.html.
(function () {
  var cfg = window.WARUNG;
  var WIB = 7 * 3600e3, HARI = 86400e3;

  function menit(jam) {
    var p = jam.split(":");
    return +p[0] * 60 + +p[1];
  }

  // Menit sejak tengah malam di Semarang, apa pun zona waktu pengunjung.
  function menitWIB(now) {
    return Math.floor(((now + WIB) % HARI) / 60e3);
  }

  function tengahMalamBerikutnya(now) {
    return (Math.floor((now + WIB) / HARI) + 1) * HARI - WIB;
  }

  // Gabungkan jadwal dengan pilihan manual pemilik.
  function hitung(data, now) {
    var m = menitWIB(now);
    var jadwal = m >= menit(cfg.buka) && m < menit(cfg.tutup);
    var berlaku = !!data && (!data.until || now < data.until);
    var manual = berlaku && (data.mode === "open" || data.mode === "closed");
    return {
      buka: manual ? data.mode === "open" : jadwal,
      manual: manual,
      sebelumBuka: m < menit(cfg.buka),
      // Tidak berlaku kalau pemilik sengaja menutup hari itu.
      segera: !manual && m >= menit(cfg.segera) && m < menit(cfg.buka),
      menit: m,
      catatan: berlaku && typeof data.note === "string" ? data.note : ""
    };
  }

  // Dengarkan perubahan secara langsung. cb(data, terhubung)
  function dengarkan(cb) {
    if (!cfg.firebaseUrl) { cb(null, false); return; }
    var url = cfg.firebaseUrl.replace(/\/+$/, "") + "/status.json";
    var terakhir = null;

    function mulai() {
      var es = new EventSource(url);
      es.addEventListener("put", function (e) {
        var pesan = JSON.parse(e.data);
        if (pesan.path === "/") {
          terakhir = pesan.data;
          cb(terakhir, true);
        } else {
          ambil();
        }
      });
      es.addEventListener("patch", ambil);
      es.onerror = function () {
        cb(terakhir, false);
        // Putus sementara disambung ulang oleh browser; kalau ditolak, coba lagi nanti.
        if (es.readyState === EventSource.CLOSED) setTimeout(mulai, 30000);
      };
    }

    function ambil() {
      fetch(url).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (d) { terakhir = d; cb(d, true); }, function () { cb(terakhir, false); });
    }

    // HP sering memutus koneksi saat layar mati; cek ulang begitu halaman dilihat lagi.
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) ambil();
    });

    mulai();
  }

  window.StatusWarung = {
    hitung: hitung,
    dengarkan: dengarkan,
    menit: menit,
    tengahMalamBerikutnya: tengahMalamBerikutnya
  };
})();
