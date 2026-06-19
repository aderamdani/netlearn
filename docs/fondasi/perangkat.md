# Perangkat Jaringan

<div class="learn-goals">

**Tujuan Belajar**

- Mengenal perangkat-perangkat utama pembentuk jaringan.
- Memahami di layer mana tiap perangkat bekerja.
- Membedakan hub, switch, router, dan perangkat lainnya.

</div>

## Perangkat dan layer-nya

Setiap perangkat jaringan bekerja pada "layer" tertentu (mengacu ke [model OSI](/model-layer/osi) yang dibahas berikutnya). Memahami ini membantu Anda tahu apa yang dikerjakan masing-masing.

| Perangkat | Layer OSI | Fungsi singkat |
|---|---|---|
| **Repeater** | 1 (Fisik) | Menguatkan sinyal agar bisa menempuh jarak lebih jauh. |
| **Hub** | 1 (Fisik) | Meneruskan data ke **semua** port (kuno, boros). |
| **Switch** | 2 (Data Link) | Meneruskan data hanya ke port tujuan berdasarkan MAC. |
| **Bridge** | 2 (Data Link) | Menghubungkan dua segmen LAN. |
| **Router** | 3 (Jaringan) | Menghubungkan jaringan berbeda, menentukan rute berdasarkan IP. |
| **Access Point (AP)** | 2 (Data Link) | Menyediakan akses Wi-Fi ke jaringan kabel. |
| **Modem** | 1 (Fisik) | Mengubah sinyal digital ↔ analog (ke ISP). |
| **Firewall** | 3–7 | Menyaring lalu lintas untuk keamanan. |

## Hub vs Switch

Keduanya menghubungkan banyak perangkat, tapi cara kerjanya beda jauh.

```mermaid
graph TD
    subgraph Hub["HUB — broadcast ke semua"]
        H((Hub)) --> H1[PC 1]
        H --> H2[PC 2 tujuan]
        H --> H3[PC 3]
    end
    subgraph Switch["SWITCH — kirim ke tujuan saja"]
        S((Switch)) -.-> S1[PC 1]
        S ==> S2[PC 2 tujuan]
        S -.-> S3[PC 3]
    end
```

- **Hub** mengirim data masuk ke **semua** port — boros bandwidth dan tidak aman. Sudah usang.
- **Switch** "belajar" alamat MAC tiap perangkat dan hanya mengirim ke port tujuan — efisien dan standar saat ini.

## Router: penghubung antarjaringan

**Router** bekerja di Layer 3 dan tugasnya menghubungkan **jaringan yang berbeda** — misalnya LAN rumah Anda dengan internet. Router menentukan **jalur terbaik** (routing) berdasarkan alamat IP tujuan. Dibahas tuntas di [bab IP & Routing](/ip-routing/routing).

## Access Point & perangkat nirkabel

- **Access Point (AP)** memancarkan Wi-Fi dan menjembatani perangkat nirkabel ke jaringan kabel.
- **Wireless Router** = gabungan router + switch + AP dalam satu kotak (perangkat Wi-Fi rumahan umumnya seperti ini).

## Perangkat di sisi penyedia & jarak jauh

- **Modem** menghubungkan rumah Anda ke jaringan ISP (via kabel, fiber, atau seluler).
- **ONT/ONU** — perangkat ujung pada jaringan **fiber optic** (FTTH). Lihat [Fiber Optic](/media-transmisi/fiber-optic).
- **Modem VSAT** — terminal untuk komunikasi via satelit di area terpencil. Lihat [VSAT](/media-transmisi/vsat).

## Studi Kasus: Apa isi "kotak Wi-Fi" di rumah?

Perangkat yang sering disebut "router Wi-Fi" dari ISP sebenarnya menggabungkan beberapa fungsi:

1. **Modem** — terhubung ke ISP.
2. **Router** — membagi internet ke jaringan lokal & melakukan NAT.
3. **Switch** — beberapa port LAN di belakangnya.
4. **Access Point** — memancarkan Wi-Fi.

Satu kotak, empat peran.

## Poin Penting

- Perangkat bekerja di layer berbeda: repeater/hub (L1), switch (L2), router (L3).
- Switch menggantikan hub karena efisien dan aman.
- Router menghubungkan jaringan berbeda berdasarkan IP.
- Perangkat Wi-Fi rumahan biasanya menggabungkan modem + router + switch + AP.

<Quiz
  :questions="[
    {
      q: 'Perangkat yang meneruskan data hanya ke port tujuan berdasarkan MAC address adalah?',
      options: ['Hub', 'Switch', 'Repeater', 'Modem'],
      answer: 1,
      explain: 'Switch (Layer 2) belajar MAC address dan mengirim data hanya ke port tujuan.'
    },
    {
      q: 'Perangkat yang menghubungkan dua jaringan berbeda dan menentukan rute berdasarkan IP adalah?',
      options: ['Switch', 'Hub', 'Router', 'Bridge'],
      answer: 2,
      explain: 'Router bekerja di Layer 3 dan menentukan rute antarjaringan berdasarkan alamat IP.'
    },
    {
      q: 'Pada layer berapa switch bekerja?',
      options: ['Layer 1 (Fisik)', 'Layer 2 (Data Link)', 'Layer 3 (Jaringan)', 'Layer 4 (Transport)'],
      answer: 1,
      explain: 'Switch bekerja di Layer 2 (Data Link) menggunakan MAC address.'
    }
  ]"
/>
