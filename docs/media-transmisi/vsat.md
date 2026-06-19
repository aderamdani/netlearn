# VSAT & Komunikasi Satelit

<div class="learn-goals">

**Tujuan Belajar**

- Memahami apa itu VSAT dan kapan dipakai.
- Mengenal komponen sistem VSAT dan cara kerjanya.
- Memahami jenis orbit satelit (GEO, MEO, LEO) dan dampaknya pada latency.

</div>

## Apa itu VSAT?

**VSAT (Very Small Aperture Terminal)** adalah teknologi komunikasi data via **satelit** menggunakan antena parabola berdiameter kecil (umumnya 0,75–2,4 meter). VSAT memungkinkan koneksi internet dan data di lokasi yang **tidak terjangkau kabel atau seluler** — seperti pulau terpencil, kapal, pertambangan, perkebunan, atau daerah pasca-bencana.

Untuk negara kepulauan seperti Indonesia, VSAT berperan penting menghubungkan wilayah 3T (Terdepan, Terpencil, Tertinggal).

## Cara kerja VSAT

Data dari terminal di lokasi terpencil dikirim ke **satelit**, lalu dipantulkan ke **stasiun bumi pusat (hub/teleport/gateway)** yang terhubung ke internet — dan sebaliknya.

```mermaid
graph TD
    SAT[Satelit di orbit]
    REMOTE[Terminal VSAT<br/>lokasi terpencil] -->|uplink| SAT
    SAT -->|downlink| HUB[Hub / Teleport<br/>stasiun bumi]
    HUB --> INET[Internet]
    INET --> HUB
    HUB -->|uplink| SAT
    SAT -->|downlink| REMOTE
    style SAT fill:#bfdbfe,stroke:#1d4ed8
    style REMOTE fill:#dbeafe,stroke:#1d4ed8
```

## Komponen sistem VSAT

| Komponen | Letak | Fungsi |
|---|---|---|
| **Antena parabola** | Lokasi pengguna | Memancar & menerima sinyal ke/dari satelit. |
| **BUC** (Block Up Converter) | Di antena | Menguatkan & menaikkan frekuensi sinyal kirim (uplink). |
| **LNB** (Low Noise Block) | Di antena | Menerima & menurunkan frekuensi sinyal terima (downlink). |
| **Modem VSAT** | Dalam ruangan | Menghubungkan jaringan lokal ke sistem satelit. |
| **Satelit** | Orbit | Memantulkan/meneruskan sinyal. |
| **Hub/Teleport** | Stasiun bumi pusat | Gerbang ke internet & pengelola jaringan. |

## Band frekuensi VSAT

| Band | Frekuensi | Ciri |
|---|---|---|
| **C-band** | 4–8 GHz | Tahan hujan, antena besar |
| **Ku-band** | 12–18 GHz | Umum, antena lebih kecil, agak terpengaruh hujan |
| **Ka-band** | 26–40 GHz | Kecepatan tinggi, paling terpengaruh hujan (rain fade) |

**Rain fade** — pelemahan sinyal saat hujan deras — lebih terasa di Ku/Ka-band.

## Jenis orbit satelit & dampaknya

Ini sangat memengaruhi **latency** (delay):

| Orbit | Ketinggian | Latency | Contoh |
|---|---|---|---|
| **GEO** (Geostationary) | ~35.786 km | Tinggi (~500–600 ms) | VSAT tradisional |
| **MEO** (Medium Earth) | ~8.000–20.000 km | Sedang (~125–250 ms) | O3b |
| **LEO** (Low Earth) | ~500–2.000 km | Rendah (~20–50 ms) | Starlink, OneWeb |

```mermaid
graph TD
    EARTH[Bumi] --- LEO[LEO ~550 km<br/>latency rendah]
    EARTH --- MEO[MEO ~8000+ km<br/>latency sedang]
    EARTH --- GEO[GEO ~35786 km<br/>latency tinggi]
    style LEO fill:#dbeafe,stroke:#1d4ed8
    style GEO fill:#60a5fa,stroke:#1d4ed8
```

Satelit **GEO** diam relatif terhadap bumi (antena bisa tetap mengarah ke satu titik) tapi jaraknya jauh → latency tinggi. **LEO** seperti Starlink jauh lebih dekat → latency rendah, tapi butuh banyak satelit & antena yang melacak pergerakan.

## Kelebihan & kekurangan VSAT

**Kelebihan:**
- Menjangkau **mana saja** — tak butuh infrastruktur darat.
- Cepat digelar di lokasi baru/darurat.
- Cakupan luas, cocok untuk negara kepulauan.

**Kekurangan:**
- **Latency tinggi** (terutama GEO) — kurang ideal untuk game/real-time.
- Terpengaruh cuaca (**rain fade**).
- Biaya perangkat & langganan relatif mahal.
- Bandwidth lebih terbatas dibanding fiber.

## Studi Kasus: Internet di pulau terpencil

Sebuah desa di pulau kecil tanpa kabel fiber maupun sinyal seluler butuh internet untuk sekolah dan puskesmas. Solusinya:

1. Pasang **antena VSAT** + **modem** di kantor desa.
2. Sinyal dikirim ke **satelit**, diteruskan ke **teleport** yang terhubung internet.
3. Dari modem VSAT, koneksi dibagi lewat **router Wi-Fi** ke perangkat warga.
4. Jika butuh latency rendah (mis. telemedicine), pertimbangkan layanan **LEO** seperti Starlink ketimbang GEO tradisional.

## Poin Penting

- VSAT = komunikasi data via satelit dengan antena parabola kecil.
- Cocok untuk lokasi tanpa infrastruktur darat (pulau, kapal, tambang).
- Komponen kunci: antena, BUC, LNB, modem, satelit, hub/teleport.
- Orbit menentukan latency: GEO tinggi, LEO (Starlink) rendah.
- Kelemahan: latency, rain fade, biaya.

<Quiz
  :questions="[
    {
      q: 'VSAT paling tepat digunakan pada situasi?',
      options: ['Kantor di pusat kota dengan fiber', 'Pulau terpencil tanpa kabel & sinyal seluler', 'Antar-ruangan dalam satu gedung', 'Menghubungkan dua PC bersebelahan'],
      answer: 1,
      explain: 'VSAT unggul di lokasi tanpa infrastruktur darat seperti pulau terpencil.'
    },
    {
      q: 'Jenis orbit satelit mana yang memberikan latency paling rendah?',
      options: ['GEO', 'MEO', 'LEO', 'Semua sama'],
      answer: 2,
      explain: 'LEO (seperti Starlink) paling dekat ke bumi sehingga latency-nya paling rendah.'
    },
    {
      q: 'Fenomena pelemahan sinyal satelit saat hujan deras disebut?',
      options: ['Latency', 'Rain fade', 'Roaming', 'Atenuasi kabel'],
      answer: 1,
      explain: 'Rain fade adalah pelemahan sinyal akibat hujan, terutama di Ku/Ka-band.'
    },
    {
      q: 'Komponen VSAT yang menguatkan dan menaikkan frekuensi sinyal kirim (uplink) adalah?',
      options: ['LNB', 'BUC', 'Modem', 'Splitter'],
      answer: 1,
      explain: 'BUC (Block Up Converter) menangani penguatan sinyal uplink.'
    }
  ]"
/>
