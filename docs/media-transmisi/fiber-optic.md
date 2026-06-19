# Fiber Optic

<div class="learn-goals">

**Tujuan Belajar**

- Memahami cara kerja fiber optic mengirim data sebagai cahaya.
- Membedakan single-mode dan multi-mode.
- Mengenal komponen jaringan fiber (FTTH, ONT, OLT) dan konektornya.

</div>

## Apa itu fiber optic?

**Fiber optic** (serat optik) adalah media transmisi yang mengirim data sebagai **pulsa cahaya** melalui serat kaca atau plastik yang sangat tipis — lebih tipis dari rambut manusia. Karena memakai cahaya, bukan listrik, fiber unggul jauh dalam kecepatan, jarak, dan kekebalan terhadap interferensi.

## Cara kerja: total internal reflection

Cahaya merambat di dalam inti serat dengan memantul terus pada dinding pembungkus (**cladding**) melalui prinsip **pemantulan internal total (total internal reflection)**. Karena inti punya indeks bias lebih tinggi dari cladding, cahaya "terperangkap" dan merambat jauh nyaris tanpa kehilangan energi.

```mermaid
graph LR
    LASER[Laser/LED] -->|pulsa cahaya| CORE[Inti serat]
    CORE -->|pantulan internal| CORE2[merambat jauh]
    CORE2 --> DET[Photodetector]
    DET -->|ubah ke sinyal listrik| OUT[Data]
    style LASER fill:#dbeafe,stroke:#1d4ed8
    style DET fill:#60a5fa,stroke:#1d4ed8
```

## Struktur kabel fiber

| Bagian | Fungsi |
|---|---|
| **Core (inti)** | Jalur cahaya, terbuat dari kaca/plastik murni. |
| **Cladding** | Pembungkus inti, memantulkan cahaya kembali ke inti. |
| **Coating/Buffer** | Pelindung mekanis serat. |
| **Strength member** | Penguat (mis. serat aramid) agar tidak putus. |
| **Outer jacket** | Pelindung luar. |

## Single-mode vs Multi-mode

Ini perbedaan paling penting yang harus dipahami.

| Aspek | Single-mode (SMF) | Multi-mode (MMF) |
|---|---|---|
| **Diameter inti** | Sangat kecil (~9 µm) | Lebih besar (~50/62.5 µm) |
| **Sumber cahaya** | Laser | LED / VCSEL |
| **Jarak** | Sangat jauh (puluhan–ratusan km) | Pendek–menengah (ratusan m – 2 km) |
| **Bandwidth** | Sangat tinggi | Tinggi |
| **Biaya** | Lebih mahal (perangkat) | Lebih murah |
| **Pemakaian** | Backbone, antarkota, ISP | Dalam gedung, data center |
| **Warna jaket umum** | Kuning | Oranye/Aqua |

**Single-mode** mengirim satu berkas cahaya lurus — cocok jarak jauh. **Multi-mode** mengirim banyak berkas (mode) sekaligus — cukup untuk jarak pendek dengan biaya lebih rendah.

## Kelebihan & kekurangan fiber

**Kelebihan:**
- Bandwidth sangat besar (hingga Tbps).
- Jarak sangat jauh tanpa repeater.
- Kebal interferensi elektromagnetik (EMI).
- Sulit disadap — lebih aman.
- Ringan & tipis.

**Kekurangan:**
- Lebih mahal (kabel & perangkat ujung).
- Rapuh — tidak boleh ditekuk tajam.
- Pemasangan & penyambungan (splicing) butuh alat & keahlian khusus.

## Jaringan fiber ke rumah: FTTH

**FTTH (Fiber To The Home)** adalah teknologi yang membawa fiber langsung ke rumah pelanggan — dasar dari layanan internet fiber modern. Arsitektur umumnya **PON (Passive Optical Network)**:

```mermaid
graph LR
    OLT[OLT<br/>di kantor ISP] --> SPL[Splitter pasif]
    SPL --> ONT1[ONT rumah 1]
    SPL --> ONT2[ONT rumah 2]
    SPL --> ONT3[ONT rumah 3]
    style OLT fill:#bfdbfe,stroke:#1d4ed8
```

| Perangkat | Letak | Fungsi |
|---|---|---|
| **OLT** (Optical Line Terminal) | Kantor ISP | Pusat distribusi sinyal fiber. |
| **Splitter** | Di lapangan | Membagi satu fiber ke banyak pelanggan (pasif, tanpa listrik). |
| **ONT/ONU** (Optical Network Terminal/Unit) | Rumah pelanggan | Mengubah sinyal cahaya ↔ sinyal listrik untuk perangkat Anda. |

Istilah terkait: **GPON** dan **XGS-PON** adalah standar PON yang menentukan kecepatan layanan.

## Konektor fiber yang umum

- **SC** — Square Connector, klik push-pull, umum di FTTH.
- **LC** — Lucent Connector, kecil, umum di data center.
- **FC** — berulir, untuk lingkungan bergetar.
- **ST** — bayonet, model lama.

## Splicing & terminasi

Menyambung fiber butuh teknik khusus:
- **Fusion splicing** — melelehkan dua ujung serat dengan alat khusus (rugi sinyal sangat kecil).
- **Mechanical splicing** — menyambung secara mekanis (lebih cepat, rugi sedikit lebih besar).

## Studi Kasus: Internet fiber di rumah

Saat Anda berlangganan "internet fiber":

1. Fiber dari **OLT** ISP berjalan melalui jaringan distribusi.
2. **Splitter** membagi sinyal ke rumah Anda dan tetangga.
3. **ONT** di rumah mengubah cahaya menjadi sinyal untuk router Wi-Fi Anda.
4. Anda menikmati koneksi cepat dan stabil — inilah keunggulan fiber dibanding tembaga.

## Poin Penting

- Fiber optic mengirim data sebagai cahaya melalui pemantulan internal total.
- Single-mode untuk jarak jauh (backbone); multi-mode untuk jarak pendek (gedung/data center).
- Fiber kebal EMI, sangat cepat, dan berjangkauan jauh, tapi lebih mahal & rapuh.
- FTTH memakai arsitektur PON: OLT → splitter → ONT.

<Quiz
  :questions="[
    {
      q: 'Fiber optic mengirim data dalam bentuk?',
      options: ['Sinyal listrik', 'Pulsa cahaya', 'Gelombang radio', 'Medan magnet'],
      answer: 1,
      explain: 'Fiber optic mengirim data sebagai pulsa cahaya melalui serat kaca/plastik.'
    },
    {
      q: 'Jenis fiber yang paling cocok untuk jarak sangat jauh (backbone antarkota) adalah?',
      options: ['Multi-mode', 'Single-mode', 'Coaxial', 'UTP Cat6'],
      answer: 1,
      explain: 'Single-mode (SMF) mendukung jarak puluhan hingga ratusan kilometer.'
    },
    {
      q: 'Perangkat di rumah pelanggan yang mengubah sinyal cahaya menjadi sinyal listrik disebut?',
      options: ['OLT', 'Splitter', 'ONT/ONU', 'Switch'],
      answer: 2,
      explain: 'ONT/ONU berada di sisi pelanggan dan mengubah cahaya ke sinyal listrik.'
    },
    {
      q: 'Mengapa fiber optic kebal terhadap interferensi elektromagnetik?',
      options: ['Karena memakai cahaya, bukan listrik', 'Karena sangat tebal', 'Karena ada baterai', 'Karena memakai tembaga murni'],
      answer: 0,
      explain: 'Fiber memakai cahaya sehingga tidak terpengaruh medan elektromagnetik.'
    }
  ]"
/>
