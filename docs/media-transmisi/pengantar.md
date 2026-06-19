# Pengantar Media Transmisi

<div class="learn-goals">

**Tujuan Belajar**

- Memahami apa itu media transmisi dan perannya di Layer 1.
- Membedakan media kabel (guided) dan nirkabel (unguided).
- Mengenal parameter penting: bandwidth, latency, atenuasi.

</div>

## Apa itu media transmisi?

**Media transmisi** adalah jalur fisik yang dilalui data dari satu perangkat ke perangkat lain. Inilah inti dari [Layer 1 (Physical)](/model-layer/osi). Tanpa media, tidak ada data yang berpindah.

Media transmisi dibagi dua kelompok besar:

```mermaid
graph TD
    M[Media Transmisi] --> G[Guided / Berkabel]
    M --> U[Unguided / Nirkabel]
    G --> G1[Kabel Tembaga]
    G --> G2[Fiber Optic]
    U --> U1[Radio / Wi-Fi]
    U --> U2[Microwave]
    U --> U3[Satelit / VSAT]
    style M fill:#bfdbfe,stroke:#1d4ed8
```

## Media Guided (berkabel)

Data merambat melalui jalur fisik yang terarah:

- **[Kabel tembaga](/media-transmisi/kabel-tembaga)** — UTP, STP, coaxial. Murah, umum di LAN.
- **[Fiber optic](/media-transmisi/fiber-optic)** — mengirim data sebagai cahaya. Sangat cepat & jauh.

## Media Unguided (nirkabel)

Data merambat lewat udara/ruang sebagai gelombang elektromagnetik:

- **[Wireless / Wi-Fi & radio](/media-transmisi/wireless)** — untuk mobilitas.
- **Microwave** — antar-titik jarak jauh (line of sight).
- **[VSAT / satelit](/media-transmisi/vsat)** — menjangkau area terpencil tanpa infrastruktur darat.

## Parameter penting media transmisi

Saat membandingkan media, perhatikan istilah-istilah ini:

| Parameter | Arti | Catatan |
|---|---|---|
| **Bandwidth** | Kapasitas data per detik (bps) | Makin tinggi makin baik |
| **Throughput** | Kecepatan nyata yang tercapai | Selalu ≤ bandwidth |
| **Latency** | Waktu tempuh data (ms) | Makin rendah makin baik |
| **Atenuasi** | Pelemahan sinyal sepanjang jarak | Fiber paling tahan |
| **Interferensi** | Gangguan sinyal eksternal | Tembaga rentan, fiber kebal |
| **Jangkauan** | Jarak maksimum efektif | Fiber & satelit unggul |

## Mengapa pemilihan media penting?

Pemilihan media menentukan kecepatan, biaya, keandalan, dan jangkauan jaringan. Kabel UTP cocok untuk satu ruangan; fiber untuk antar-gedung atau backbone; VSAT untuk pulau terpencil yang tak terjangkau kabel. Bab-bab berikut membahas masing-masing secara mendalam, lalu ditutup dengan [studi kasus pemilihan media](/media-transmisi/studi-kasus).

## Poin Penting

- Media transmisi = jalur fisik data (Layer 1).
- Dua kelompok: guided (kabel tembaga, fiber) dan unguided (Wi-Fi, microwave, satelit).
- Parameter kunci: bandwidth, latency, atenuasi, interferensi, jangkauan.

<Quiz
  :questions="[
    {
      q: 'Media transmisi bekerja di layer OSI nomor?',
      options: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)'],
      answer: 0,
      explain: 'Media transmisi adalah inti dari Layer 1 (Physical).'
    },
    {
      q: 'Manakah yang termasuk media unguided (nirkabel)?',
      options: ['Fiber optic', 'Kabel UTP', 'VSAT / satelit', 'Coaxial'],
      answer: 2,
      explain: 'VSAT memakai gelombang lewat satelit — termasuk media unguided.'
    }
  ]"
/>
