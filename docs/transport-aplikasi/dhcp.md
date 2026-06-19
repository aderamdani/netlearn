# DHCP

<div class="learn-goals">

**Tujuan Belajar**

- Memahami fungsi DHCP dalam pemberian IP otomatis.
- Memahami proses DORA.
- Mengenal konsep lease dan reservation.

</div>

## Apa itu DHCP?

Bayangkan harus mengatur IP, subnet mask, gateway, dan DNS **secara manual** di tiap perangkat — melelahkan dan rawan salah. **DHCP (Dynamic Host Configuration Protocol)** mengotomatiskan ini: saat perangkat terhubung, ia otomatis mendapat konfigurasi IP dari **server DHCP**.

## Apa saja yang diberikan DHCP?

- **Alamat IP**
- **Subnet mask**
- **Default gateway** (router)
- **Server DNS**
- Kadang: lease time, NTP, dll.

## Proses DORA

DHCP bekerja lewat empat langkah, disingkat **DORA**:

```mermaid
sequenceDiagram
    participant C as Client (baru terhubung)
    participant S as Server DHCP
    C->>S: 1. DISCOVER (broadcast: ada server DHCP?)
    S-->>C: 2. OFFER (saya tawarkan IP 192.168.1.50)
    C->>S: 3. REQUEST (saya minta IP itu)
    S-->>C: 4. ACK (oke, IP itu milikmu)
```

| Langkah | Nama | Arti |
|---|---|---|
| 1 | **D**iscover | Client mencari server DHCP (broadcast). |
| 2 | **O**ffer | Server menawarkan sebuah IP. |
| 3 | **R**equest | Client meminta IP yang ditawarkan. |
| 4 | **A**cknowledge | Server mengonfirmasi & meminjamkan IP. |

## Lease (masa pinjam)

IP dari DHCP bersifat **dipinjam** untuk durasi tertentu (**lease time**). Sebelum habis, client memperpanjang (renew). Jika perangkat pergi, IP kembali ke pool untuk dipakai perangkat lain — efisien.

## Reservation (IP tetap)

Kadang kita ingin perangkat tertentu (mis. printer, server) **selalu** mendapat IP yang sama. **DHCP reservation** mengikat sebuah IP ke [MAC address](/data-link/ethernet) perangkat itu — praktis untuk perangkat yang harus mudah ditemukan.

## DHCP memakai port 67 & 68

- **Port 67** — server.
- **Port 68** — client.
- Berjalan di atas UDP. Lihat [Port & Socket](/transport-aplikasi/port-socket).

## Studi Kasus: Menyambung Wi-Fi kafe

Saat Anda menyambung Wi-Fi kafe, dalam sekejap perangkat dapat IP, gateway, dan DNS — tanpa Anda mengetik apa pun. Itulah DORA bekerja di balik layar. Saat Anda pergi dan lease habis, IP itu dikembalikan untuk pelanggan berikutnya.

## Poin Penting

- DHCP memberi konfigurasi IP otomatis (IP, mask, gateway, DNS).
- Prosesnya: Discover → Offer → Request → Acknowledge (DORA).
- IP dipinjam selama lease time, lalu diperpanjang atau dikembalikan.
- Reservation mengikat IP tetap ke MAC tertentu.

<Quiz
  :questions="[
    {
      q: 'Apa kepanjangan dan urutan proses DORA?',
      options: ['Discover, Offer, Request, Acknowledge', 'Detect, Open, Reply, Accept', 'Deliver, Order, Read, Ack', 'Discover, Order, Request, Allow'],
      answer: 0,
      explain: 'DORA = Discover, Offer, Request, Acknowledge.'
    },
    {
      q: 'Apa yang TIDAK diberikan oleh DHCP?',
      options: ['Alamat IP', 'Subnet mask', 'Default gateway', 'Kecepatan internet'],
      answer: 3,
      explain: 'DHCP memberi konfigurasi IP, bukan mengatur kecepatan internet.'
    },
    {
      q: 'Agar sebuah printer selalu mendapat IP yang sama, kita memakai?',
      options: ['Broadcast', 'DHCP Reservation', 'NAT', 'Subnetting'],
      answer: 1,
      explain: 'DHCP reservation mengikat IP tetap ke MAC address perangkat.'
    }
  ]"
/>
