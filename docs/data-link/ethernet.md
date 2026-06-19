# Ethernet & MAC Address

<div class="learn-goals">

**Tujuan Belajar**

- Memahami Ethernet sebagai teknologi LAN dominan.
- Memahami struktur dan fungsi MAC address.
- Mengenal struktur frame Ethernet.

</div>

## Ethernet: standar LAN

**Ethernet** adalah teknologi [Layer 2 (Data Link)](/model-layer/osi) yang paling banyak dipakai untuk LAN berkabel. Ethernet mendefinisikan bagaimana perangkat dalam satu jaringan lokal berbagi media dan saling mengirim **frame**.

Kecepatan Ethernet berkembang: 10 Mbps → 100 Mbps (Fast Ethernet) → 1 Gbps (Gigabit) → 10/40/100 Gbps.

## MAC Address

Setiap perangkat jaringan punya **MAC address (Media Access Control)** — pengenal unik yang "ditanam" di NIC oleh pabrik. Ini adalah alamat **fisik** Layer 2.

Format: 48-bit, ditulis 12 digit heksadesimal, contoh:

```
00:1A:2B:3C:4D:5E
```

- **24 bit pertama (OUI)** — kode pabrikan (mis. Cisco, Intel).
- **24 bit terakhir** — nomor unik perangkat dari pabrik tersebut.

### MAC vs IP

| Aspek | MAC Address | IP Address |
|---|---|---|
| Layer | 2 (Data Link) | 3 (Network) |
| Sifat | Fisik, permanen | Logis, bisa berubah |
| Cakupan | Jaringan lokal | Antarjaringan |
| Contoh | `00:1A:2B:3C:4D:5E` | `192.168.1.10` |

Analogi: **IP** seperti alamat rumah (bisa pindah), **MAC** seperti nomor KTP perangkat (tetap).

## Struktur Frame Ethernet

```mermaid
graph LR
    P[Preamble] --> DST[MAC Tujuan]
    DST --> SRC[MAC Sumber]
    SRC --> T[Type/Length]
    T --> DATA[Data / Payload]
    DATA --> FCS[FCS - cek error]
    style DST fill:#dbeafe,stroke:#1d4ed8
    style SRC fill:#bfdbfe,stroke:#1d4ed8
    style FCS fill:#93c5fd,stroke:#1d4ed8
```

- **Preamble** — sinkronisasi awal.
- **MAC Tujuan & Sumber** — alamat fisik penerima & pengirim.
- **Type/Length** — jenis protokol layer atas (mis. IPv4).
- **Data** — payload (paket IP di dalamnya).
- **FCS (Frame Check Sequence)** — deteksi error dengan CRC.

## Bagaimana frame dikirim dalam LAN

Saat PC A ingin mengirim ke PC B di LAN yang sama:

1. PC A membungkus data dalam frame dengan **MAC tujuan = MAC PC B**.
2. Switch menerima frame, melihat MAC tujuan, dan meneruskan **hanya** ke port PC B.
3. Jika MAC tujuan belum dikenal, switch mem-*flood* ke semua port (kecuali asal).

Bagaimana PC A tahu MAC PC B dari alamat IP-nya? Lewat **ARP (Address Resolution Protocol)** — yang menanyakan "siapa pemilik IP ini?" dan dijawab dengan MAC.

## Broadcast, Unicast, Multicast

- **Unicast** — satu pengirim ke satu penerima (MAC spesifik).
- **Broadcast** — ke semua perangkat (MAC `FF:FF:FF:FF:FF:FF`).
- **Multicast** — ke sekelompok perangkat tertentu.

## Poin Penting

- Ethernet adalah teknologi LAN berkabel dominan di Layer 2.
- MAC address = pengenal fisik unik 48-bit milik tiap NIC.
- MAC bersifat fisik/permanen; IP bersifat logis/berubah.
- Frame Ethernet berisi MAC tujuan, MAC sumber, data, dan FCS untuk cek error.

<Quiz
  :questions="[
    {
      q: 'MAC address bekerja pada layer OSI nomor?',
      options: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 4'],
      answer: 1,
      explain: 'MAC address adalah alamat fisik di Layer 2 (Data Link).'
    },
    {
      q: 'Berapa panjang sebuah MAC address?',
      options: ['32 bit', '48 bit', '64 bit', '128 bit'],
      answer: 1,
      explain: 'MAC address sepanjang 48 bit (12 digit heksadesimal).'
    },
    {
      q: 'Protokol apa yang memetakan alamat IP ke MAC address?',
      options: ['DNS', 'DHCP', 'ARP', 'ICMP'],
      answer: 2,
      explain: 'ARP (Address Resolution Protocol) menemukan MAC dari sebuah IP.'
    }
  ]"
/>
