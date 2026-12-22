// PENGATURAN WEBSITE — cukup ubah bagian di dalam tanda kutip.
window.WARUNG = {
  // Jadwal harian (WIB)
  buka: "08:00",
  tutup: "19:00",
  // Mulai jam ini sampai buka, papan menulis "Bentar lagi buka"
  segera: "06:30",

  // Nomor WhatsApp, awali dengan 62 tanpa tanda +
  whatsapp: "6287835163253",

  // Saklar buka/tutup langsung (lihat README bagian "Saklar Buka/Tutup").
  // Selama masih kosong, status mengikuti jadwal di atas.
  // Kedua nilai ini memang boleh terlihat publik; pengamannya ada di aturan database.
  firebaseUrl: "https://soto-tanjung-default-rtdb.asia-southeast1.firebasedatabase.app",
  firebaseApiKey: "AIzaSyCd5yJJtMrQ1KdR0Kv_fELhURHh15MuZiU",

  // Foto makanan. Selama masih kosong, bagian Galeri tidak ditampilkan.
  // Contoh: { file: "images/soto.webp", judul: "Soto ayam mangkok besar" },
  foto: []
};
