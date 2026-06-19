# Pengantar Jaringan Komputer

<div class="learn-goals">

**Tujuan Belajar**

- Memahami apa itu jaringan komputer dan mengapa diperlukan.
- Mengenali komponen dasar pembentuk jaringan.
- Memahami konsep client, server, dan protokol secara umum.

</div>

## Apa itu jaringan komputer?

**Jaringan komputer** adalah dua perangkat atau lebih yang saling terhubung agar dapat **berbagi data dan sumber daya**. Perangkat itu bisa berupa komputer, laptop, ponsel, printer, server, kamera CCTV, hingga sensor IoT.

Tanpa jaringan, setiap komputer berdiri sendiri seperti pulau terpisah. Untuk memindahkan file, Anda harus menyalinnya ke flashdisk. Dengan jaringan, file bisa dikirim dalam hitungan detik, printer bisa dipakai bersama, dan jutaan orang bisa mengakses layanan yang sama di internet.

## Mengapa jaringan penting?

Hampir semua hal yang kita lakukan secara digital bergantung pada jaringan:

- **Komunikasi** — email, pesan instan, panggilan video.
- **Berbagi sumber daya** — printer, penyimpanan, koneksi internet.
- **Akses informasi** — membuka website, streaming, perbankan online.
- **Kolaborasi** — dokumen bersama, sistem perusahaan, cloud.

## Komponen dasar sebuah jaringan

Setiap jaringan, sekecil apa pun, dibangun dari beberapa elemen inti:

| Komponen | Peran |
|---|---|
| **Node / Host** | Perangkat yang terhubung (komputer, ponsel, server). |
| **Media transmisi** | Jalur data: kabel, fiber optic, atau gelombang radio. |
| **Network Interface Card (NIC)** | Kartu jaringan yang menghubungkan host ke media. |
| **Perangkat penghubung** | Switch, router, access point yang mengatur lalu lintas data. |
| **Protokol** | Aturan main komunikasi (mis. TCP/IP, HTTP). |

## Client dan Server

Dua peran paling umum dalam jaringan:

- **Client** — perangkat yang **meminta** layanan. Contoh: browser di laptop Anda.
- **Server** — perangkat yang **menyediakan** layanan. Contoh: server web yang menyimpan halaman situs.

```mermaid
sequenceDiagram
    participant C as Client (Browser)
    participant S as Server (Web Server)
    C->>S: Permintaan (request) halaman
    S-->>C: Balasan (response) berisi halaman
```

Tidak semua jaringan bermodel client-server. Ada juga **peer-to-peer (P2P)**, di mana setiap perangkat bisa menjadi client sekaligus server — misalnya berbagi file langsung antar dua laptop.

## Protokol: bahasa bersama

Agar dua perangkat berbeda merek dan sistem operasi bisa "mengerti" satu sama lain, mereka harus memakai **protokol** yang sama — yaitu sekumpulan aturan baku tentang format dan urutan pertukaran data. Internet berdiri di atas kumpulan protokol bernama **TCP/IP**, yang akan kita bahas tuntas di bagian berikutnya.

## Studi Kasus: Membuka sebuah website

Saat Anda mengetik `vertexdata.web.id` di browser:

1. Komputer Anda (**client**) bertanya ke **server DNS**: "Berapa alamat IP situs ini?"
2. Setelah dapat alamat IP, browser mengirim **request** ke server web situs tersebut.
3. Server web membalas dengan file HTML, CSS, gambar.
4. Browser merakit semuanya menjadi halaman yang Anda lihat.

Semua ini terjadi melalui jaringan, dalam waktu kurang dari satu detik.

## Poin Penting

- Jaringan = perangkat yang terhubung untuk berbagi data & sumber daya.
- Komponen inti: host, media transmisi, NIC, perangkat penghubung, protokol.
- Model umum: client-server dan peer-to-peer.
- Protokol adalah aturan bersama agar perangkat bisa berkomunikasi.

<Quiz
  :questions="[
    {
      q: 'Apa fungsi utama sebuah jaringan komputer?',
      options: ['Mempercepat prosesor', 'Berbagi data dan sumber daya', 'Menambah kapasitas hard disk', 'Mengganti sistem operasi'],
      answer: 1,
      explain: 'Jaringan memungkinkan perangkat berbagi data dan sumber daya seperti file, printer, dan koneksi internet.'
    },
    {
      q: 'Dalam model client-server, perangkat yang menyediakan layanan disebut?',
      options: ['Client', 'Node', 'Server', 'Switch'],
      answer: 2,
      explain: 'Server menyediakan layanan, sedangkan client memintanya.'
    },
    {
      q: 'Mengapa protokol diperlukan dalam jaringan?',
      options: ['Agar perangkat berbeda dapat saling memahami', 'Untuk mempercantik tampilan', 'Agar kabel lebih kuat', 'Untuk menambah RAM'],
      answer: 0,
      explain: 'Protokol adalah aturan bersama yang membuat perangkat berbeda merek/OS bisa berkomunikasi.'
    }
  ]"
/>
