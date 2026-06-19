# Kabel Tembaga: UTP, STP, dan Coaxial

<div class="learn-goals">

**Tujuan Belajar**

- Mengenal jenis kabel tembaga dan strukturnya.
- Memahami kategori kabel UTP (Cat5e, Cat6, dst).
- Mengetahui standar urutan kabel (T568A/B) dan batas jaraknya.

</div>

## Kabel tembaga: tulang punggung LAN

Kabel tembaga mengirim data sebagai **sinyal listrik**. Murah, mudah dipasang, dan masih jadi pilihan utama untuk koneksi dalam ruangan. Tiga jenis utama: **UTP**, **STP**, dan **coaxial**.

## UTP — Unshielded Twisted Pair

Kabel paling umum di LAN. Terdiri dari 4 pasang kawat yang **dipilin** (twisted) untuk mengurangi interferensi, tanpa pelindung logam.

- **Kelebihan:** murah, fleksibel, mudah dipasang.
- **Kekurangan:** rentan interferensi elektromagnetik (EMI).
- **Konektor:** RJ45.
- **Jarak maksimum:** ~100 meter per segmen.

### Kategori UTP

| Kategori | Kecepatan | Frekuensi | Pemakaian |
|---|---|---|---|
| **Cat5e** | 1 Gbps | 100 MHz | LAN umum (masih banyak dipakai) |
| **Cat6** | 1–10 Gbps* | 250 MHz | LAN modern |
| **Cat6a** | 10 Gbps | 500 MHz | Data center, jarak lebih jauh |
| **Cat7** | 10 Gbps | 600 MHz | Lingkungan ber-EMI tinggi |
| **Cat8** | 25–40 Gbps | 2000 MHz | Data center jarak pendek |

*Cat6 mencapai 10 Gbps hanya sampai ~55 m.

## STP — Shielded Twisted Pair

Mirip UTP, tapi dengan **lapisan pelindung (shield)** logam untuk meredam interferensi.

- **Kelebihan:** tahan EMI — cocok untuk pabrik, dekat mesin besar.
- **Kekurangan:** lebih mahal, lebih kaku, butuh grounding yang benar.

## Coaxial (Coax)

Satu konduktor tengah dikelilingi isolator dan pelindung. Dulu dipakai untuk LAN dan TV kabel.

- **Pemakaian sekarang:** TV kabel, internet kabel (DOCSIS), CCTV.
- **Sudah jarang** untuk LAN modern (digantikan UTP & fiber).

## Standar urutan kabel: T568A & T568B

Saat memasang konektor RJ45, urutan warna kawat mengikuti standar **T568A** atau **T568B**. Yang penting **konsisten** di kedua ujung.

- **Straight-through** (kedua ujung sama) — menghubungkan perangkat berbeda (PC ↔ switch).
- **Crossover** (T568A di satu ujung, T568B di ujung lain) — menghubungkan perangkat sejenis (PC ↔ PC). *Catatan: perangkat modern dengan Auto-MDIX membuat crossover jarang diperlukan.*

## Studi Kasus: Memilih kabel untuk kantor

Sebuah kantor butuh kabel untuk koneksi meja-ke-switch sejauh ~40 meter, dengan rencana upgrade ke 10 Gbps di masa depan. Pilihan tepat: **Cat6a** — mendukung 10 Gbps penuh hingga 100 m dan tahan beberapa tahun ke depan. Cat5e cukup bila hanya butuh 1 Gbps dan ingin hemat.

## Poin Penting

- UTP paling umum di LAN; jarak maksimum ~100 m.
- Kategori UTP (Cat5e → Cat8) menentukan kecepatan maksimum.
- STP punya pelindung EMI; coaxial kini untuk TV/internet kabel.
- Straight-through untuk perangkat berbeda, crossover untuk sejenis.

<Quiz
  :questions="[
    {
      q: 'Berapa jarak maksimum umum untuk satu segmen kabel UTP?',
      options: ['10 meter', '100 meter', '500 meter', '1 kilometer'],
      answer: 1,
      explain: 'Standar Ethernet membatasi UTP sekitar 100 meter per segmen.'
    },
    {
      q: 'Apa keunggulan utama STP dibanding UTP?',
      options: ['Lebih murah', 'Lebih tahan interferensi (EMI)', 'Lebih ringan', 'Tidak butuh konektor'],
      answer: 1,
      explain: 'STP punya pelindung logam yang meredam interferensi elektromagnetik.'
    },
    {
      q: 'Kategori kabel UTP mana yang mendukung 10 Gbps hingga 100 m?',
      options: ['Cat5e', 'Cat6', 'Cat6a', 'Cat3'],
      answer: 2,
      explain: 'Cat6a mendukung 10 Gbps penuh hingga jarak 100 meter.'
    }
  ]"
/>
