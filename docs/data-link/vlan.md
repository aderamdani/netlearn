# VLAN

<div class="learn-goals">

**Tujuan Belajar**

- Memahami konsep VLAN dan manfaatnya.
- Memahami bagaimana VLAN memecah broadcast domain.
- Mengenal access port, trunk port, dan tagging 802.1Q.

</div>

## Apa itu VLAN?

**VLAN (Virtual LAN)** adalah cara membagi satu switch fisik menjadi **beberapa jaringan logis terpisah**. Perangkat di VLAN berbeda tidak bisa saling berkomunikasi langsung — seolah berada di switch yang berbeda — meski terhubung ke switch fisik yang sama.

```mermaid
graph TD
    SW{{Switch fisik}}
    SW --- V10A[VLAN 10 · HRD]
    SW --- V10B[VLAN 10 · HRD]
    SW --- V20A[VLAN 20 · Keuangan]
    SW --- V20B[VLAN 20 · Keuangan]
    style V10A fill:#dbeafe,stroke:#1d4ed8
    style V10B fill:#dbeafe,stroke:#1d4ed8
    style V20A fill:#93c5fd,stroke:#1d4ed8
    style V20B fill:#93c5fd,stroke:#1d4ed8
```

Pada gambar di atas, HRD (VLAN 10) dan Keuangan (VLAN 20) terpisah meski memakai switch yang sama.

## Mengapa pakai VLAN?

- **Keamanan** — memisahkan departemen sensitif (mis. Keuangan) dari yang lain.
- **Mengurangi broadcast** — tiap VLAN adalah **broadcast domain** sendiri, jadi broadcast tidak menyebar ke seluruh jaringan.
- **Fleksibilitas** — pengelompokan logis tanpa memindah kabel fisik.
- **Manajemen** — lebih mudah mengatur kebijakan per kelompok.

## VLAN memecah broadcast domain

Ingat dari bab [Switching](/data-link/switching): switch tidak memecah broadcast domain secara default. **VLAN-lah yang melakukannya.** Setiap VLAN = satu broadcast domain terpisah. Broadcast di VLAN 10 tidak akan terdengar di VLAN 20.

## Jenis port

| Jenis port | Fungsi |
|---|---|
| **Access port** | Terhubung ke satu perangkat akhir (PC), milik satu VLAN. |
| **Trunk port** | Menghubungkan antar-switch, membawa lalu lintas **banyak VLAN** sekaligus. |

## Tagging 802.1Q

Saat lalu lintas banyak VLAN melewati satu **trunk**, switch perlu tahu frame milik VLAN mana. Standar **IEEE 802.1Q** menyisipkan **tag VLAN** (berisi VLAN ID) ke dalam frame Ethernet.

```mermaid
graph LR
    SW1{{Switch 1}} ==Trunk 802.1Q==> SW2{{Switch 2}}
    SW1 --- A[VLAN 10]
    SW1 --- B[VLAN 20]
    SW2 --- C[VLAN 10]
    SW2 --- D[VLAN 20]
```

Frame dari VLAN 10 diberi tag "10" sebelum melewati trunk, lalu tag dilepas di sisi tujuan. Begitu pula VLAN 20.

## Komunikasi antar-VLAN

Karena VLAN terpisah secara Layer 2, untuk menghubungkannya butuh perangkat Layer 3 — **router** atau **switch Layer 3**. Konsep ini sering disebut **inter-VLAN routing** (atau "router on a stick"). Lihat [Routing](/ip-routing/routing).

## Studi Kasus: Memisahkan jaringan tamu

Sebuah kantor ingin tamu bisa pakai Wi-Fi tanpa mengakses jaringan internal. Solusinya:

1. Buat **VLAN 99** khusus tamu.
2. Hubungkan SSID tamu ke VLAN 99.
3. Atur agar VLAN 99 hanya bisa ke internet, tidak ke VLAN internal.

Hasilnya: tamu terisolasi dari data perusahaan, meski memakai infrastruktur yang sama.

## Poin Penting

- VLAN membagi satu switch fisik menjadi beberapa jaringan logis.
- Setiap VLAN adalah broadcast domain terpisah → lebih aman & efisien.
- Access port = satu VLAN (ke PC); trunk port = banyak VLAN (antar-switch).
- 802.1Q menambahkan tag VLAN pada frame di trunk.
- Komunikasi antar-VLAN butuh router / switch Layer 3.

<Quiz
  :questions="[
    {
      q: 'Apa manfaat utama VLAN terkait broadcast?',
      options: ['Memperbesar broadcast domain', 'Memecah jaringan jadi beberapa broadcast domain', 'Menghapus MAC address', 'Mempercepat CPU switch'],
      answer: 1,
      explain: 'Setiap VLAN menjadi broadcast domain terpisah, membatasi penyebaran broadcast.'
    },
    {
      q: 'Port yang membawa lalu lintas banyak VLAN antar-switch disebut?',
      options: ['Access port', 'Trunk port', 'Console port', 'Uplink fisik'],
      answer: 1,
      explain: 'Trunk port membawa banyak VLAN sekaligus menggunakan tagging 802.1Q.'
    },
    {
      q: 'Untuk menghubungkan dua VLAN berbeda diperlukan?',
      options: ['Hub', 'Repeater', 'Router atau switch Layer 3', 'Kabel crossover'],
      answer: 2,
      explain: 'VLAN terpisah di Layer 2, jadi butuh perangkat Layer 3 untuk inter-VLAN routing.'
    }
  ]"
/>
