# Model OSI 7 Layer

<div class="learn-goals">

**Tujuan Belajar**

- Memahami fungsi tiap dari 7 layer model OSI.
- Mengetahui contoh protokol dan perangkat di tiap layer.
- Memakai model OSI sebagai kerangka berpikir saat troubleshooting.

</div>

## Apa itu model OSI?

**OSI (Open Systems Interconnection)** adalah model konseptual yang membagi proses komunikasi jaringan menjadi **7 layer (lapisan)**. Model ini dibuat agar produk dari vendor berbeda bisa bekerja sama, dan agar kita punya kerangka berpikir yang rapi untuk memahami serta memperbaiki jaringan.

OSI adalah model **referensi** — bukan implementasi nyata. Di dunia nyata kita memakai [TCP/IP](/model-layer/tcp-ip), tapi OSI sangat berguna untuk belajar dan diagnosis.

## Tujuh layer dari atas ke bawah

```mermaid
graph TD
    L7[7 · Application — antarmuka aplikasi] --> L6
    L6[6 · Presentation — enkripsi & format] --> L5
    L5[5 · Session — kelola sesi] --> L4
    L4[4 · Transport — TCP/UDP, keandalan] --> L3
    L3[3 · Network — IP & routing] --> L2
    L2[2 · Data Link — MAC, switch] --> L1
    L1[1 · Physical — kabel, sinyal]
    style L7 fill:#dbeafe,stroke:#1d4ed8
    style L4 fill:#bfdbfe,stroke:#1d4ed8
    style L3 fill:#93c5fd,stroke:#1d4ed8
    style L1 fill:#60a5fa,stroke:#1d4ed8
```

### Layer 1 — Physical (Fisik)
Mengurus pengiriman **bit mentah** (0 dan 1) melalui media fisik.
- **Contoh:** kabel UTP, fiber optic, gelombang radio, konektor RJ45.
- **Perangkat:** repeater, hub, kabel.

### Layer 2 — Data Link
Mengubah bit menjadi **frame** dan menangani pengiriman antar perangkat dalam satu jaringan lokal lewat **MAC address**.
- **Contoh:** Ethernet, Wi-Fi (802.11), PPP.
- **Perangkat:** switch, bridge, NIC.

### Layer 3 — Network (Jaringan)
Menangani **pengalamatan logis (IP)** dan **routing** — menentukan jalur paket antarjaringan.
- **Contoh:** IP, ICMP, routing (OSPF, BGP).
- **Perangkat:** router.

### Layer 4 — Transport
Menjamin data sampai utuh dan berurutan. Mengatur **segmentasi**, kontrol aliran, dan keandalan.
- **Contoh:** TCP (andal), UDP (cepat). Lihat [TCP vs UDP](/transport-aplikasi/tcp-udp).

### Layer 5 — Session
Membuka, mengelola, dan menutup **sesi** komunikasi antar aplikasi.
- **Contoh:** NetBIOS, RPC, kontrol sesi.

### Layer 6 — Presentation
Menerjemahkan **format data**: enkripsi/dekripsi, kompresi, encoding.
- **Contoh:** TLS/SSL, JPEG, ASCII, Unicode.

### Layer 7 — Application
Layer terdekat dengan pengguna — **antarmuka aplikasi** ke jaringan.
- **Contoh:** HTTP, HTTPS, DNS, FTP, SMTP. Lihat [HTTP & TLS](/transport-aplikasi/http-tls).

## Cara mengingat urutannya

Dari layer 1 ke 7, jembatan keledai populer (Inggris):

> **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way
> (Physical, Data Link, Network, Transport, Session, Presentation, Application)

## Mengapa OSI berguna saat troubleshooting?

Saat jaringan bermasalah, OSI membantu Anda menelusuri dari bawah ke atas:

1. **Layer 1:** Kabel terpasang? Lampu link menyala?
2. **Layer 2:** Switch mengenali perangkat? VLAN benar?
3. **Layer 3:** Bisa `ping` ke gateway? IP & subnet benar?
4. **Layer 4–7:** Port terbuka? Aplikasi & DNS jalan?

Pendekatan berlapis ini mencegah Anda menebak-nebak.

## Poin Penting

- OSI membagi komunikasi jadi 7 layer, dari fisik (1) sampai aplikasi (7).
- Tiap layer punya tugas, protokol, dan perangkat khasnya.
- OSI adalah model referensi — kerangka berpikir, bukan implementasi nyata.
- Sangat berguna sebagai panduan troubleshooting berlapis.

<Quiz
  :questions="[
    {
      q: 'Routing dan pengalamatan IP terjadi di layer OSI nomor?',
      options: ['Layer 2', 'Layer 3', 'Layer 4', 'Layer 7'],
      answer: 1,
      explain: 'Layer 3 (Network) menangani IP dan routing.'
    },
    {
      q: 'TCP dan UDP bekerja di layer?',
      options: ['Transport (4)', 'Network (3)', 'Session (5)', 'Application (7)'],
      answer: 0,
      explain: 'TCP dan UDP adalah protokol Layer 4 (Transport).'
    },
    {
      q: 'MAC address dan switch berkaitan dengan layer?',
      options: ['Physical (1)', 'Data Link (2)', 'Network (3)', 'Transport (4)'],
      answer: 1,
      explain: 'MAC address dan switch bekerja di Layer 2 (Data Link).'
    }
  ]"
/>
