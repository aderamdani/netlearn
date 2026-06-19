# DNS

<div class="learn-goals">

**Tujuan Belajar**

- Memahami fungsi DNS sebagai "buku telepon internet".
- Memahami proses resolusi DNS langkah demi langkah.
- Mengenal jenis record DNS yang umum.

</div>

## Apa itu DNS?

Manusia mengingat **nama** (`google.com`), tapi komputer butuh **alamat IP** (`142.250.x.x`). **DNS (Domain Name System)** adalah sistem yang menerjemahkan nama domain menjadi alamat IP — ibarat **buku telepon internet**.

## Hierarki DNS

DNS tersusun hierarkis dari kanan ke kiri pada sebuah domain:

```mermaid
graph TD
    ROOT["Root (.)"] --> TLD["TLD (.com, .id, .web.id)"]
    TLD --> AUTH["Authoritative<br/>(vertexdata.web.id)"]
    AUTH --> HOST["Host (netlearn.vertexdata.web.id)"]
    style ROOT fill:#bfdbfe,stroke:#1d4ed8
    style HOST fill:#93c5fd,stroke:#1d4ed8
```

## Proses resolusi DNS

Saat Anda membuka `netlearn.vertexdata.web.id`:

```mermaid
sequenceDiagram
    participant C as Komputer Anda
    participant R as DNS Resolver (ISP)
    participant Root as Root Server
    participant TLD as TLD Server (.id)
    participant Auth as Authoritative Server
    C->>R: Alamat netlearn.vertexdata.web.id?
    R->>Root: Siapa urus .id?
    Root-->>R: Tanya TLD .id
    R->>TLD: Siapa urus vertexdata.web.id?
    TLD-->>R: Tanya authoritative-nya
    R->>Auth: Berapa IP-nya?
    Auth-->>R: 76.76.21.21
    R-->>C: 76.76.21.21
```

1. Komputer bertanya ke **resolver** (biasanya milik ISP).
2. Resolver bertanya ke **root server** → diarahkan ke server **TLD** (`.id`).
3. TLD mengarahkan ke server **authoritative** domain.
4. Authoritative menjawab IP-nya.
5. Jawaban di-**cache** agar permintaan berikutnya lebih cepat.

## Caching

Untuk efisiensi, hasil DNS disimpan sementara (**cache**) di banyak tingkat: browser, OS, resolver. Lama penyimpanan diatur oleh nilai **TTL** tiap record. Itu sebabnya perubahan DNS tidak langsung berlaku di mana-mana.

## Jenis DNS Record

| Record | Fungsi |
|---|---|
| **A** | Nama → alamat IPv4 |
| **AAAA** | Nama → alamat IPv6 |
| **CNAME** | Alias nama ke nama lain |
| **MX** | Mail server domain |
| **NS** | Name server domain |
| **TXT** | Teks bebas (verifikasi, SPF, dll) |
| **PTR** | IP → nama (reverse lookup) |

## Kaitan dengan deploy NetLearn

Saat mengarahkan subdomain `netlearn.vertexdata.web.id` ke Vercel, Anda menambahkan record **CNAME** yang mengarah ke `cname.vercel-dns.com`. Inilah DNS dalam praktik nyata — lihat [panduan deploy](/lanjutan/lab).

## DNS memakai port 53

DNS umumnya berjalan di **port 53** (UDP untuk query cepat, TCP untuk data besar). Lihat [Port & Socket](/transport-aplikasi/port-socket).

## Poin Penting

- DNS menerjemahkan nama domain → alamat IP.
- Resolusi melibatkan resolver, root, TLD, dan authoritative server.
- Hasil di-cache (diatur TTL) untuk efisiensi.
- Record umum: A, AAAA, CNAME, MX, NS, TXT.

<Quiz
  :questions="[
    {
      q: 'Apa fungsi utama DNS?',
      options: ['Mengenkripsi data', 'Menerjemahkan nama domain ke alamat IP', 'Membagi alamat IP', 'Mengatur routing'],
      answer: 1,
      explain: 'DNS menerjemahkan nama domain menjadi alamat IP.'
    },
    {
      q: 'Record DNS yang memetakan nama ke alamat IPv4 adalah?',
      options: ['AAAA', 'CNAME', 'A', 'MX'],
      answer: 2,
      explain: 'Record A memetakan nama ke IPv4; AAAA untuk IPv6.'
    },
    {
      q: 'DNS umumnya berjalan di port?',
      options: ['80', '443', '53', '22'],
      answer: 2,
      explain: 'DNS menggunakan port 53.'
    }
  ]"
/>
