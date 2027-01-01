# Pintar BM

Game belajar Bahasa Melayu untuk kanak-kanak 6 tahun, bersama Kiko si kancil. Ada 10 permainan, setiap satu 10 tahap, dengan suara, muzik dan animasi. Boleh dimain di telefon, tablet dan laptop.

**Main:** https://firdauspeace.github.io/Pintar-BM/

## Pasang di skrin utama

- **Android:** buka pautan dalam Chrome, tekan **Pasang**.
- **iPhone/iPad:** buka dalam Safari, tekan Kongsi, kemudian **Tambah ke Skrin Utama**.
- **Laptop:** buka dalam Chrome atau Edge, tekan ikon pasang di bar alamat.

Selepas dibuka sekali, game boleh dimain tanpa internet.

## Fail

| Fail | Kegunaan |
|---|---|
| `index.html` | Keseluruhan game (gaya, lukisan SVG dan kod) |
| `suara.mp3` | Semua rakaman suara dalam satu fail; masa setiap klip ada dalam `index.html` |
| `sw.js` | Main luar talian. Naikkan nombor `SIMPAN` jika senarai fail berubah |
| `manifest.webmanifest`, `ikon/` | Maklumat dan ikon untuk pemasangan |

Untuk uji di komputer: `python3 -m http.server`, kemudian buka `http://localhost:8000`.

Bahan latihan bebas, bukan bahan rasmi KPM atau KKM. Suara dijana AI.
