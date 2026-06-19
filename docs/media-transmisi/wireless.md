# Wireless: Wi-Fi & Radio

<div class="learn-goals">

**Tujuan Belajar**

- Memahami cara kerja transmisi nirkabel.
- Mengenal standar Wi-Fi (802.11) dan band frekuensi.
- Memahami konsep SSID, channel, dan keamanan dasar Wi-Fi.

</div>

## Komunikasi tanpa kabel

Transmisi **nirkabel (wireless)** mengirim data lewat **gelombang elektromagnetik** (radio) melalui udara — tanpa kabel fisik. Inilah yang memungkinkan ponsel, laptop, dan perangkat IoT terhubung tanpa colokan.

## Spektrum & frekuensi

Data nirkabel dikirim pada **frekuensi** tertentu. Pita (band) yang umum untuk Wi-Fi:

| Band | Ciri | Catatan |
|---|---|---|
| **2.4 GHz** | Jangkauan jauh, tembus dinding | Lambat, ramai (banyak perangkat) |
| **5 GHz** | Lebih cepat, lebih sedikit gangguan | Jangkauan lebih pendek |
| **6 GHz** | Sangat cepat (Wi-Fi 6E/7) | Jangkauan paling pendek, perangkat baru |

Trade-off umumnya: **frekuensi tinggi = lebih cepat tapi jangkauan lebih pendek.**

## Standar Wi-Fi (IEEE 802.11)

| Generasi | Standar | Kecepatan maks (teoretis) | Band |
|---|---|---|---|
| Wi-Fi 4 | 802.11n | 600 Mbps | 2.4 & 5 GHz |
| Wi-Fi 5 | 802.11ac | ~3.5 Gbps | 5 GHz |
| Wi-Fi 6 | 802.11ax | ~9.6 Gbps | 2.4 & 5 GHz |
| Wi-Fi 6E | 802.11ax | ~9.6 Gbps | + 6 GHz |
| Wi-Fi 7 | 802.11be | ~46 Gbps | 2.4/5/6 GHz |

## Konsep penting Wi-Fi

- **SSID** — nama jaringan Wi-Fi yang Anda lihat (mis. "Kantor-Lt2").
- **Access Point (AP)** — perangkat yang memancarkan Wi-Fi (lihat [Perangkat](/fondasi/perangkat)).
- **Channel** — sub-pita dalam sebuah band. Memilih channel yang tidak tumpang tindih (mis. 1, 6, 11 di 2.4 GHz) mengurangi interferensi.
- **Roaming** — perpindahan mulus antar-AP saat bergerak.

```mermaid
graph TD
    INET[Internet] --> R[Router]
    R --> AP1[AP Lantai 1]
    R --> AP2[AP Lantai 2]
    AP1 -.Wi-Fi.-> L1[Laptop]
    AP1 -.Wi-Fi.-> P1[Ponsel]
    AP2 -.Wi-Fi.-> L2[Laptop]
```

## Keamanan Wi-Fi

Karena sinyal menyebar di udara, keamanan sangat penting:

| Protokol | Status | Catatan |
|---|---|---|
| **WEP** | Usang, tidak aman | Jangan dipakai |
| **WPA2** | Umum | Aman bila password kuat |
| **WPA3** | Terbaru | Paling aman saat ini |

Selalu pakai **WPA2/WPA3** dengan password kuat. Lihat juga [Keamanan Jaringan](/keamanan/dasar).

## Teknologi nirkabel lain

- **Bluetooth** — jarak pendek (PAN), untuk earphone/aksesori.
- **Microwave point-to-point** — koneksi antar-gedung jarak jauh dengan antena saling berhadapan (line of sight).
- **Seluler (4G/5G)** — internet mobile lewat menara BTS.
- **VSAT** — untuk area tanpa infrastruktur darat, dibahas di [bab berikutnya](/media-transmisi/vsat).

## Studi Kasus: Wi-Fi lambat di kantor

Karyawan mengeluh Wi-Fi lambat di jam sibuk. Diagnosis umum:
1. Terlalu banyak perangkat di **2.4 GHz** yang ramai → arahkan perangkat ke **5 GHz**.
2. Channel tumpang tindih dengan kantor sebelah → ganti ke channel 1/6/11.
3. Satu AP melayani terlalu banyak orang → tambah AP dan aktifkan roaming.

## Poin Penting

- Wireless mengirim data lewat gelombang radio di frekuensi tertentu.
- 2.4 GHz jangkauan jauh tapi ramai; 5/6 GHz cepat tapi jangkauan pendek.
- Standar 802.11 berkembang dari Wi-Fi 4 sampai Wi-Fi 7.
- Selalu amankan dengan WPA2/WPA3.

<Quiz
  :questions="[
    {
      q: 'Band Wi-Fi mana yang umumnya punya jangkauan paling jauh tapi lebih lambat?',
      options: ['2.4 GHz', '5 GHz', '6 GHz', '60 GHz'],
      answer: 0,
      explain: '2.4 GHz menjangkau lebih jauh dan menembus dinding, tapi lebih lambat dan ramai.'
    },
    {
      q: 'Protokol keamanan Wi-Fi yang sudah usang dan tidak aman adalah?',
      options: ['WPA2', 'WPA3', 'WEP', 'AES'],
      answer: 2,
      explain: 'WEP sudah usang dan mudah ditembus — gunakan WPA2/WPA3.'
    },
    {
      q: 'Nama jaringan Wi-Fi yang terlihat saat memindai disebut?',
      options: ['Channel', 'SSID', 'MAC', 'Band'],
      answer: 1,
      explain: 'SSID adalah nama jaringan Wi-Fi.'
    }
  ]"
/>
