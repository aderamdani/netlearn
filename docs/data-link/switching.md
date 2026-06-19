# Switching

<div class="learn-goals">

**Tujuan Belajar**

- Memahami cara kerja switch di Layer 2.
- Memahami MAC address table dan proses learning/forwarding.
- Mengenal istilah collision domain dan broadcast domain.

</div>

## Apa yang dilakukan switch?

**Switch** adalah perangkat Layer 2 yang menghubungkan banyak perangkat dalam satu LAN dan meneruskan frame **hanya ke port tujuan** — bukan ke semua port seperti hub. Inilah inti **switching**.

## MAC Address Table

Switch membangun **MAC address table** (CAM table) yang memetakan **MAC address → port**. Tabel ini diisi otomatis melalui proses **learning**.

```mermaid
graph TD
    SW{{Switch}}
    SW ---|Port 1| A[PC A · AA:AA]
    SW ---|Port 2| B[PC B · BB:BB]
    SW ---|Port 3| C[PC C · CC:CC]
```

Contoh isi tabel:

| MAC Address | Port |
|---|---|
| AA:AA | 1 |
| BB:BB | 2 |
| CC:CC | 3 |

## Tiga proses inti switching

1. **Learning** — saat frame masuk, switch mencatat **MAC sumber** dan port asalnya ke tabel.
2. **Forwarding** — jika **MAC tujuan** ada di tabel, frame diteruskan hanya ke port itu.
3. **Flooding** — jika MAC tujuan **belum dikenal** (atau broadcast), frame dikirim ke semua port kecuali asal.

```mermaid
sequenceDiagram
    participant A as PC A (Port 1)
    participant SW as Switch
    participant B as PC B (Port 2)
    A->>SW: Frame ke BB:BB
    Note over SW: Catat AA:AA di Port 1 (learning)
    Note over SW: BB:BB belum dikenal → flood
    SW->>B: Frame diteruskan
    B->>SW: Balasan ke AA:AA
    Note over SW: Catat BB:BB di Port 2
    SW->>A: Diteruskan langsung (forwarding)
```

## Collision Domain vs Broadcast Domain

Dua konsep penting yang membedakan hub dan switch:

| Istilah | Arti | Hub | Switch |
|---|---|---|---|
| **Collision domain** | Area di mana tabrakan data bisa terjadi | Satu (besar) | Satu per port (kecil) |
| **Broadcast domain** | Area yang menerima broadcast | Satu | Satu (kecuali dipisah VLAN) |

- **Switch memecah collision domain** — tiap port punya domain sendiri, jadi tidak ada tabrakan. Inilah keunggulan besar atas hub.
- **Switch tidak memecah broadcast domain** secara default — untuk itu perlu [VLAN](/data-link/vlan).

## Metode forwarding

- **Store-and-forward** — terima frame penuh, cek error (FCS), baru teruskan. Lebih aman.
- **Cut-through** — teruskan begitu MAC tujuan terbaca. Lebih cepat, tapi bisa meneruskan frame rusak.

## Studi Kasus: Mengapa hub digantikan switch

Di jaringan dengan hub, semua perangkat berbagi satu collision domain — makin banyak perangkat, makin sering tabrakan, makin lambat. Switch memberi tiap perangkat "jalur sendiri", menghilangkan tabrakan, dan memungkinkan komunikasi penuh (full-duplex). Itulah kenapa switch sepenuhnya menggantikan hub.

## Poin Penting

- Switch meneruskan frame berdasarkan MAC address table.
- Tiga proses: learning, forwarding, flooding.
- Switch memecah collision domain (tiap port sendiri), tapi tidak broadcast domain.
- Untuk memecah broadcast domain, gunakan VLAN.

<Quiz
  :questions="[
    {
      q: 'Apa yang dicatat switch saat proses learning?',
      options: ['IP tujuan', 'MAC sumber dan port asalnya', 'Nama domain', 'Nomor port aplikasi'],
      answer: 1,
      explain: 'Switch mencatat MAC sumber beserta port tempat frame masuk.'
    },
    {
      q: 'Apa yang dilakukan switch jika MAC tujuan belum ada di tabelnya?',
      options: ['Membuang frame', 'Flooding ke semua port kecuali asal', 'Mengirim ke router', 'Menyimpan ke disk'],
      answer: 1,
      explain: 'Jika tujuan belum dikenal, switch mem-flood ke semua port kecuali port asal.'
    },
    {
      q: 'Switch memecah ... tetapi tidak memecah ... secara default.',
      options: ['broadcast domain; collision domain', 'collision domain; broadcast domain', 'IP; MAC', 'VLAN; port'],
      answer: 1,
      explain: 'Switch memecah collision domain per port, tapi broadcast domain tetap satu (perlu VLAN untuk memecahnya).'
    }
  ]"
/>
