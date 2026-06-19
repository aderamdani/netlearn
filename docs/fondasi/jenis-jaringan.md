# Jenis Jaringan: LAN, WAN, MAN, PAN

<div class="learn-goals">

**Tujuan Belajar**

- Membedakan jenis jaringan berdasarkan cakupan geografisnya.
- Memahami contoh nyata masing-masing jenis.
- Mengenal istilah turunan seperti WLAN, SAN, dan VPN.

</div>

## Klasifikasi berdasarkan cakupan

Jaringan dikelompokkan berdasarkan seberapa luas area yang dicakupnya — dari satu meja sampai antarbenua.

```mermaid
graph LR
    PAN[PAN<br/>~10 m] --> LAN[LAN<br/>1 gedung]
    LAN --> MAN[MAN<br/>1 kota]
    MAN --> WAN[WAN<br/>antarkota/negara]
    style PAN fill:#dbeafe,stroke:#1d4ed8
    style LAN fill:#bfdbfe,stroke:#1d4ed8
    style MAN fill:#93c5fd,stroke:#1d4ed8
    style WAN fill:#60a5fa,stroke:#1d4ed8
```

## PAN — Personal Area Network

Jaringan dengan cakupan paling kecil, sekitar **beberapa meter**, di sekitar satu orang.

- **Contoh:** Bluetooth menghubungkan ponsel ke earphone, smartwatch ke ponsel.
- **Teknologi:** Bluetooth, USB, NFC, Zigbee.

## LAN — Local Area Network

Jaringan dalam **area terbatas** seperti satu rumah, kantor, atau gedung sekolah.

- **Contoh:** Komputer-komputer di satu lab yang terhubung ke switch yang sama.
- **Ciri:** Kecepatan tinggi, kepemilikan pribadi, jangkauan terbatas.
- **Varian:** **WLAN** (Wireless LAN) adalah LAN tanpa kabel — yaitu Wi-Fi.

## MAN — Metropolitan Area Network

Jaringan yang mencakup **satu kota** atau wilayah metropolitan.

- **Contoh:** Jaringan yang menghubungkan beberapa kantor cabang bank di satu kota; jaringan kampus antar-gedung yang tersebar.
- **Ciri:** Lebih luas dari LAN, sering dikelola penyedia layanan atau pemerintah kota.

## WAN — Wide Area Network

Jaringan dengan cakupan **sangat luas** — antarkota, antarnegara, bahkan antarbenua. **Internet adalah WAN terbesar di dunia.**

- **Contoh:** Jaringan perusahaan multinasional yang menghubungkan kantor di Jakarta, Singapura, dan London.
- **Ciri:** Memakai infrastruktur penyedia (ISP), fiber optic jarak jauh, dan kadang **VSAT** untuk area terpencil.

## Tabel perbandingan

| Jenis | Cakupan | Kecepatan khas | Contoh |
|---|---|---|---|
| **PAN** | ~10 meter | Rendah–sedang | Bluetooth, NFC |
| **LAN** | 1 gedung | Sangat tinggi | Kantor, lab komputer |
| **MAN** | 1 kota | Tinggi | Jaringan antar-cabang kota |
| **WAN** | Antarnegara | Bervariasi | Internet, jaringan korporat global |

## Istilah turunan lain

- **WLAN** — LAN nirkabel (Wi-Fi).
- **SAN** (Storage Area Network) — jaringan khusus untuk penyimpanan data berkecepatan tinggi.
- **VPN** (Virtual Private Network) — "terowongan" aman di atas jaringan publik agar terasa seperti satu LAN privat. Dibahas di [bab Keamanan](/keamanan/vpn).

## Studi Kasus: Sekolah dengan beberapa gedung

Sebuah sekolah punya 3 gedung dalam satu kompleks:

- Tiap gedung punya **LAN** sendiri (komputer + switch).
- Ketiga LAN dihubungkan menjadi satu **MAN** kecil lewat fiber antar-gedung.
- Sekolah terhubung ke **internet (WAN)** lewat ISP.
- Guru menghubungkan laptop ke proyektor lewat **PAN** (Bluetooth/USB).

## Poin Penting

- Jaringan diklasifikasikan berdasarkan cakupan: PAN < LAN < MAN < WAN.
- Internet adalah WAN terbesar.
- WLAN = LAN nirkabel; VPN = jaringan privat virtual di atas jaringan publik.

<Quiz
  :questions="[
    {
      q: 'Jaringan yang mencakup satu gedung kantor termasuk jenis?',
      options: ['PAN', 'LAN', 'MAN', 'WAN'],
      answer: 1,
      explain: 'LAN mencakup area terbatas seperti satu gedung.'
    },
    {
      q: 'Internet adalah contoh dari jenis jaringan?',
      options: ['PAN', 'LAN', 'MAN', 'WAN'],
      answer: 3,
      explain: 'Internet adalah WAN terbesar di dunia.'
    },
    {
      q: 'WLAN pada dasarnya adalah?',
      options: ['LAN tanpa kabel (Wi-Fi)', 'WAN antarnegara', 'Jaringan satelit', 'Jaringan penyimpanan'],
      answer: 0,
      explain: 'WLAN adalah Wireless LAN — yaitu LAN yang memakai Wi-Fi.'
    }
  ]"
/>
