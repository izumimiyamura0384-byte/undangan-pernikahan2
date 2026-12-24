WEBSITE UNDANGAN TASIA & ARLEN
================================

STRUKTUR
- index.html : isi dan struktur website
- style.css  : desain responsif navy, dusty blue, putih, dan gold dengan animasi reveal
- script.js  : countdown, musik, RSVP, buku tamu
- Code.gs    : backend Google Apps Script
- assets/    : tempat menyimpan foto dan musik

A. MENYIAPKAN GOOGLE SHEETS
1. Buat Google Sheets baru.
2. Salin ID dari URL: https://docs.google.com/spreadsheets/d/ID_INI/edit
3. Buka Extensions > Apps Script.
4. Ganti isi Code.gs dengan isi file Code.gs dari paket ini.
5. Ganti SPREADSHEET_ID dengan ID Google Sheets.
6. Simpan.

B. DEPLOY GOOGLE APPS SCRIPT
1. Klik Deploy > New deployment.
2. Pilih jenis Web app.
3. Execute as: Me.
4. Who has access: Anyone (agar tamu dapat mengirim RSVP).
5. Klik Deploy dan selesaikan izin akses.
6. Salin URL Web App yang berakhiran /exec.
7. Tempel URL tersebut ke konstanta SCRIPT_URL di script.js.

C. MENAMBAHKAN FOTO DAN MUSIK
- Simpan foto hitam putih untuk opening, foto utama, foto masing-masing mempelai, dan ilustrasi karikatur ke folder assets.
- Ganti blok placeholder di index.html / aturan background di style.css dengan nama file foto.
- Simpan file audio yang kamu miliki hak/izinnya sebagai assets/music.mp3.
- Website mencoba mulai dari detik ke-28 setelah tombol "Buka Undangan" ditekan. Browser dapat membatasi autoplay sebelum interaksi pengguna.

D. DATA YANG MASIH HARUS DILENGKAPI
- assets/couple-cover.jpg : foto pasangan untuk sampul pembuka.
- assets/couple-main.jpg : foto utama besar pada bagian hero.
- assets/bride.jpg : foto Adeta Natasia.
- assets/groom.jpg : foto Arlen Hasan.
- Foto hitam putih dan foto berwarna pasangan.
- Foto masing-masing mempelai.
- Ilustrasi karikatur pasangan.
- Nomor rekening, nama bank, dan nama pemilik rekening.
- Alamat lengkap untuk pengiriman hadiah.
- Link Google Maps resepsi kedua.
- File musik yang boleh digunakan.

E. MENJALANKAN WEBSITE
Buka index.html untuk pratinjau lokal. Untuk penggunaan publik, unggah folder website ke Netlify atau GitHub Pages.
Jangan unggah file rahasia atau data pribadi yang tidak diperlukan.
