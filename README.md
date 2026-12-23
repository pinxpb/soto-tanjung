# Website Soto Ayam Tanjung Semarang

Website satu halaman untuk **Soto Ayam Tanjung Semarang**: menu, jam buka, lokasi, tanya jawab, dan kontak. Dibuat dengan HTML, CSS, dan JavaScript biasa, jadi tidak perlu instalasi apa pun.

## Isi folder

| File | Fungsi |
| --- | --- |
| `index.html` | Halaman utama. Semua teks dan menu ada di sini. |
| `style.css` | Warna, huruf, dan tata letak. |
| `config.js` | **Pengaturan:** jam buka, nomor WhatsApp, saklar, dan foto. |
| `kelola.html` | Halaman pemilik untuk mengubah status buka/tutup. |
| `status.js`, `app.js` | Logika website. Biasanya tidak perlu diubah. |
| `database.rules.json` | Aturan keamanan untuk saklar buka/tutup. |
| `images/` | Gambar. Ilustrasi setiap menu ada di `images/menu/`. |
| `fonts/` | Huruf website (Shrikhand dan Plus Jakarta Sans), disimpan sendiri supaya cepat dimuat. |

## Mengubah isi website

- **Jam buka atau nomor WhatsApp:** ubah di `config.js`. Kalau jamnya berubah, cari juga `08.00` dan `08:00` di `index.html`, karena Google membaca jam dari sana.
- **Menu:** buka `index.html`, cari nama menunya (misalnya `Perkedel`), lalu ubah. Daftar yang sama ada di bagian atas file (`hasMenu`) untuk Google.
- **Foto makanan:** simpan foto di folder `images`, lalu isi `foto` di `config.js`. Bagian galeri akan muncul sendiri.

  ```js
  foto: [
    { file: "images/soto.webp", judul: "Soto ayam mangkok besar" },
    { file: "images/sate.webp", judul: "Sate kerang" }
  ]
  ```

## Saklar Buka/Tutup

Buka `kelola.html` di HP, masuk, lalu tekan **Buka**, **Tutup**, atau **Ikuti jadwal**. Website semua pengunjung langsung berubah tanpa perlu dimuat ulang.

- **Hari ini saja:** pilihan Anda berakhir tengah malam, lalu kembali ke jadwal. Jadi tidak masalah kalau lupa mengembalikan.
- **Sampai saya ubah:** cocok untuk libur panjang.
- **Catatan:** pesan singkat untuk pengunjung, misalnya "Hari ini tutup lebih awal".

Selama saklar belum dipasang, website mengikuti jadwal di `config.js`.

### Memasang saklar (sekali saja)

Saklar memakai Firebase Realtime Database dari Google. Paket gratisnya (Spark) cukup untuk website ini.

1. Buka [Firebase Console](https://console.firebase.google.com) dan buat project baru. Google Analytics tidak diperlukan.
2. **Authentication** → aktifkan metode **Email/Password** → di tab **Users**, tambahkan satu pengguna dengan email Anda dan kata sandi yang kuat. Salin **User UID** pengguna itu.
3. **Realtime Database** → **Create Database** → pilih lokasi Singapore → mulai dengan **locked mode**.
4. Di tab **Rules**, tempel isi `database.rules.json`, ganti `GANTI_DENGAN_USER_UID` dengan UID tadi, lalu **Publish**. Aturan ini membuat semua orang bisa melihat status, tetapi hanya Anda yang bisa mengubahnya.
5. Isi `config.js`:
   - `firebaseUrl`: alamat di bagian atas halaman Realtime Database, contohnya `https://nama-project-default-rtdb.asia-southeast1.firebasedatabase.app`
   - `firebaseApiKey`: **Project settings** → **General** → **Web API Key**
6. Unggah perubahan, buka `kelola.html`, lalu masuk.

`firebaseUrl` dan `firebaseApiKey` memang boleh terlihat publik. Yang harus dirahasiakan adalah **kata sandi** Anda; jangan pernah menulisnya di file mana pun.

## Website yang tayang

Website tayang di <https://sototanjung.netlify.app/> lewat Netlify. Setiap perubahan di branch `main` otomatis tayang dalam beberapa menit.

- Halaman pengunjung: `https://sototanjung.netlify.app/`
- Saklar buka/tutup: `https://sototanjung.netlify.app/kelola.html`

Kalau alamatnya berubah, ganti `og:url` dan `og:image` di `index.html` supaya gambar pratinjau di WhatsApp tetap muncul.
