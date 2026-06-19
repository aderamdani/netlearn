# Studi Kasus: Memilih Media yang Tepat

<div class="learn-goals">

**Tujuan Belajar**

- Membandingkan semua media transmisi secara langsung.
- Melatih pengambilan keputusan pemilihan media sesuai kebutuhan nyata.

</div>

## Tabel perbandingan menyeluruh

| Media | Kecepatan | Jarak | Biaya | Tahan EMI | Pemakaian ideal |
|---|---|---|---|---|---|
| **UTP (tembaga)** | 1–10 Gbps | ≤100 m | Murah | Rendah | LAN dalam ruangan |
| **STP** | 1–10 Gbps | ≤100 m | Sedang | Tinggi | Area ber-EMI (pabrik) |
| **Coaxial** | Ratusan Mbps | Ratusan m | Sedang | Sedang | TV/internet kabel, CCTV |
| **Fiber multi-mode** | 10–100 Gbps | ≤2 km | Sedang–mahal | Kebal | Dalam gedung, data center |
| **Fiber single-mode** | ≥100 Gbps | Ratusan km | Mahal | Kebal | Backbone, antarkota |
| **Wi-Fi** | s.d. puluhan Gbps | Puluhan m | Murah | Rendah | Mobilitas, perangkat mobile |
| **Microwave P2P** | Ratusan Mbps–Gbps | Puluhan km | Mahal | Sedang | Antar-gedung line of sight |
| **VSAT (satelit)** | Mbps–ratusan Mbps | Global | Mahal | Sedang | Lokasi terpencil tanpa kabel |

## Kerangka memilih media

Tanyakan empat hal ini:

```mermaid
graph TD
    Q1{Perlu mobilitas?} -->|Ya| WIFI[Wi-Fi / Seluler]
    Q1 -->|Tidak| Q2{Jarak berapa?}
    Q2 -->|< 100 m, dalam ruangan| UTP[Kabel UTP/STP]
    Q2 -->|Antar-gedung / km| FIBER[Fiber Optic]
    Q2 -->|Lokasi terpencil tanpa kabel| VSAT[VSAT / Satelit]
    style WIFI fill:#dbeafe,stroke:#1d4ed8
    style FIBER fill:#bfdbfe,stroke:#1d4ed8
    style VSAT fill:#93c5fd,stroke:#1d4ed8
```

1. **Mobilitas?** → Wi-Fi/seluler.
2. **Jarak & lokasi?** → pendek dalam ruangan (UTP), antar-gedung/jauh (fiber), terpencil (VSAT).
3. **Kebutuhan kecepatan & keandalan?** → makin tinggi, makin condong ke fiber.
4. **Anggaran?** → tembaga termurah, fiber & VSAT lebih mahal.

## Tiga skenario nyata

### Skenario A — Kantor 1 lantai, 40 orang
**Pilihan:** UTP Cat6 dari tiap meja ke switch + beberapa AP Wi-Fi untuk tamu/laptop. Murah, cepat, mudah.

### Skenario B — Kampus dengan 5 gedung berjauhan
**Pilihan:** Fiber **single-mode** sebagai backbone antar-gedung; di dalam tiap gedung pakai UTP + Wi-Fi. Fiber tahan jarak jauh & kebal interferensi.

### Skenario C — Pos pemantau di hutan terpencil
**Pilihan:** **VSAT** karena tak ada kabel maupun sinyal seluler. Bila butuh latency rendah, pilih layanan **LEO** (Starlink).

## Poin Penting

- Tidak ada media "terbaik" mutlak — pilih sesuai mobilitas, jarak, kecepatan, dan biaya.
- UTP untuk dalam ruangan, fiber untuk jarak jauh/backbone, Wi-Fi untuk mobilitas, VSAT untuk terpencil.
- Jaringan nyata biasanya menggabungkan beberapa media.

<Quiz
  :questions="[
    {
      q: 'Media paling tepat untuk backbone antar-gedung berjarak beberapa kilometer adalah?',
      options: ['UTP Cat6', 'Fiber single-mode', 'Wi-Fi', 'Coaxial'],
      answer: 1,
      explain: 'Fiber single-mode unggul untuk jarak jauh dan kebal interferensi.'
    },
    {
      q: 'Untuk pos terpencil tanpa kabel dan tanpa sinyal seluler, media yang tepat adalah?',
      options: ['UTP', 'Fiber', 'VSAT', 'STP'],
      answer: 2,
      explain: 'VSAT menjangkau lokasi tanpa infrastruktur darat.'
    }
  ]"
/>
