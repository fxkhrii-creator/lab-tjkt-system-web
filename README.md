# PORTAL INFORMASI LABORATORIUM TJKT
## SMKN 1 Gunung Sindur — Paket Final untuk GitHub Pages

Website statis berbasis HTML, CSS, dan JavaScript. Tidak memerlukan instalasi framework atau database untuk ditayangkan sebagai website informasi.

## 1. Cara membuka dan mengecek
1. Ekstrak ZIP.
2. Buka folder `LAB-TJKT-SMKN1-GUNUNGSINDUR-FINAL` di Visual Studio Code.
3. Buka `index.html`.
4. Disarankan jalankan dengan ekstensi **Live Server** agar navigasi dan asset mudah diperiksa.
5. Cek seluruh menu dan halaman sebelum dipublikasikan.

## 2. Memasukkan logo
Simpan logo jurusan dengan nama `logo-tjkt.png` dan letakkan di `assets/images/logo-tjkt.png`. Logo tampil di brand/navbar dan footer. Jika file belum ada, ikon jaringan sementara tampil sebagai fallback.

## 3. Memasukkan foto utama
Letakkan di `assets/images/` dengan nama persis:
- `hero-laboratorium.jpg` — foto utama/banner beranda.
- `profil-laboratorium.jpg` — foto bagian profil.
- `lab-software.jpg` — foto ruang Lab Software.
- `lab-hardware.jpg` — foto ruang Lab Hardware.
- `galeri-01.jpg`, `galeri-02.jpg`, `galeri-03.jpg` — foto galeri.

## 4. Memasukkan foto fasilitas
Letakkan di `assets/images/fasilitas/` dengan nama persis:
- `fasilitas-workstation.jpg`
- `fasilitas-software.jpg`
- `fasilitas-server.jpg`
- `fasilitas-komponen-pc.jpg`
- `fasilitas-router-switch.jpg`
- `fasilitas-kabel-jaringan.jpg`
- `fasilitas-tools.jpg`
- `fasilitas-inventaris.jpg`
- `fasilitas-access-point.jpg`
- `fasilitas-alat-pengujian.jpg`

Jika gambar belum dimasukkan, kartu fasilitas menampilkan placeholder/icon, bukan gambar rusak. Gunakan foto asli milik sekolah dan pastikan penggunaannya mendapat izin.

## 5. Isi folder proyek
- `index.html` — halaman utama.
- `lab-software.html` — informasi Lab Software.
- `lab-hardware.html` — informasi Lab Hardware.
- `materi.html` — pusat materi.
- `sop.html` — SOP dan tata tertib.
- `jadwal.html` — informasi jadwal.
- `inventaris.html` — kerangka inventaris.
- `informasi.html` — pengumuman dan berita.
- `kontak.html` — kontak.
- `style.css`, `subpage.css` — desain website.
- `script.js` — menu mobile, pencarian sederhana, tahun footer, navigasi aktif.
- `assets/` — tempat logo dan foto.
- `.nojekyll` — konfigurasi sederhana GitHub Pages.

## 6. Publikasi melalui GitHub Pages
1. Buat repository baru di GitHub.
2. Upload **seluruh isi folder proyek** ke root repository. Jangan hanya mengunggah ZIP atau folder pembungkus ZIP.
3. Pastikan `index.html` terlihat di halaman utama repository (root).
4. Masuk ke **Settings → Pages**.
5. Pada **Build and deployment**, pilih **Deploy from a branch**.
6. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
7. Tunggu proses deploy selesai dan buka alamat GitHub Pages yang ditampilkan GitHub.

## 7. Tautan resmi sekolah
- Website sekolah: https://smkn1gunungsindur.sch.id/
- Kanal resmi sekolah: https://linktr.ee/smkn1gs
- Referensi identitas/NPSN: https://referensi.data.kemendikdasmen.go.id/tabs.php?npsn=20271184

## 8. Catatan penting sebelum tayang
- Paket ini belum berisi foto sekolah/laboratorium. Masukkan dokumentasi asli pada folder yang disediakan.
- Isi jadwal, SOP, berita, materi, kontak, dan inventaris perlu diperiksa serta dilengkapi oleh guru/pengelola lab sebelum menjadi informasi resmi.
- Daftar fasilitas adalah kategori rancangan, bukan verifikasi jumlah atau ketersediaan alat di sekolah.
- Website ini statis. Belum ada login admin, database, formulir peminjaman aktif, atau dashboard untuk mengubah konten.
- Google Fonts dan Font Awesome menggunakan CDN; koneksi internet diperlukan agar font dan ikon eksternal tampil.
