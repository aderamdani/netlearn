# Studi Kasus: Perjalanan Sebuah Paket

<div class="learn-goals">

**Tujuan Belajar**

- Menggabungkan semua konsep model & layer dalam satu skenario nyata.
- Memahami urutan peristiwa saat membuka sebuah website.

</div>

## Skenario

Anda mengetik `https://netlearn.vertexdata.web.id` di browser dan menekan Enter. Apa yang sebenarnya terjadi? Mari ikuti perjalanan datanya, layer demi layer.

## Langkah 1 — Resolusi DNS

Browser belum tahu alamat IP situs. Ia bertanya ke server **DNS**:

```mermaid
sequenceDiagram
    participant B as Browser
    participant D as Server DNS
    B->>D: Berapa IP netlearn.vertexdata.web.id?
    D-->>B: 76.76.21.21
```

Sekarang browser tahu harus menghubungi `76.76.21.21`. Lihat detail di [DNS](/transport-aplikasi/dns).

## Langkah 2 — Membangun koneksi TCP

Sebelum mengirim data HTTP, browser membuka koneksi **TCP** lewat **three-way handshake**:

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: SYN
    S-->>C: SYN-ACK
    C->>S: ACK
    Note over C,S: Koneksi terbentuk
```

Karena `https`, dilanjutkan **TLS handshake** untuk enkripsi. Lihat [HTTP & TLS](/transport-aplikasi/http-tls).

## Langkah 3 — Enkapsulasi & pengiriman

Permintaan HTTP turun melalui layer-layer ([enkapsulasi](/model-layer/enkapsulasi)):

1. **Application:** `GET / HTTP/1.1` disusun.
2. **Transport:** dibungkus segment TCP (port tujuan 443).
3. **Network:** dibungkus packet IP (tujuan 76.76.21.21).
4. **Data Link:** dibungkus frame (MAC router/gateway).
5. **Physical:** dikirim sebagai bit lewat kabel/Wi-Fi.

## Langkah 4 — Melewati router (routing)

Paket tidak langsung sampai. Ia melompat dari router ke router (**hop**) sampai mencapai server:

```mermaid
graph LR
    PC[Komputer Anda] --> R1[Router rumah]
    R1 --> ISP[Router ISP]
    ISP --> INET[Internet / backbone]
    INET --> SRV[Server tujuan]
```

Di tiap hop, router membaca **IP tujuan** dan meneruskan ke jalur terbaik. Lihat [Routing](/ip-routing/routing).

## Langkah 5 — Server membalas

Server menerima paket, melakukan **dekapsulasi** (membuka header layer demi layer), memproses permintaan, lalu mengirim balasan berisi HTML — yang menempuh perjalanan serupa kembali ke browser Anda.

## Langkah 6 — Render

Browser menerima HTML, CSS, dan gambar, lalu merakitnya menjadi halaman yang Anda lihat. Semua langkah di atas — DNS, TCP, TLS, routing, enkapsulasi — terjadi dalam waktu kurang dari satu detik.

## Ringkasan perjalanan

| Tahap | Layer utama | Yang terjadi |
|---|---|---|
| Resolusi DNS | Application | Nama → IP |
| TCP handshake | Transport | Bangun koneksi |
| Enkapsulasi | Semua | Bungkus data |
| Routing | Network | Hop antar router |
| Dekapsulasi | Semua | Buka data di server |
| Render | Application | Halaman tampil |

## Poin Penting

- Membuka satu website melibatkan DNS, TCP/TLS, enkapsulasi, dan routing.
- Paket melompat antar router (hop) berdasarkan IP tujuan.
- Sisi penerima melakukan dekapsulasi — kebalikan dari pengirim.

<Quiz
  :questions="[
    {
      q: 'Apa langkah pertama saat browser membuka sebuah domain?',
      options: ['Three-way handshake', 'Resolusi DNS (nama ke IP)', 'Render HTML', 'Routing'],
      answer: 1,
      explain: 'Browser perlu tahu alamat IP dulu lewat DNS sebelum bisa menghubungi server.'
    },
    {
      q: 'Perpindahan paket dari satu router ke router berikutnya disebut?',
      options: ['Handshake', 'Hop', 'Enkapsulasi', 'Broadcast'],
      answer: 1,
      explain: 'Setiap lompatan antar router disebut hop.'
    }
  ]"
/>
