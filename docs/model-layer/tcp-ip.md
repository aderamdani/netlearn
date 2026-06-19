# Model TCP/IP

<div class="learn-goals">

**Tujuan Belajar**

- Memahami model TCP/IP yang dipakai di dunia nyata.
- Memetakan layer TCP/IP ke model OSI.
- Mengenal protokol kunci di tiap layer.

</div>

## Model yang benar-benar dipakai

Jika [OSI](/model-layer/osi) adalah model untuk **belajar**, maka **TCP/IP** adalah model yang **benar-benar menjalankan internet**. Model ini lebih ringkas — hanya **4 layer** (beberapa versi menyebut 5).

## Pemetaan TCP/IP ke OSI

```mermaid
graph LR
    subgraph TCPIP["TCP/IP (4 layer)"]
        T4[Application]
        T3[Transport]
        T2[Internet]
        T1[Network Access]
    end
    subgraph OSI["OSI (7 layer)"]
        O7[Application]
        O6[Presentation]
        O5[Session]
        O4[Transport]
        O3[Network]
        O2[Data Link]
        O1[Physical]
    end
    T4 -.-> O7
    T4 -.-> O6
    T4 -.-> O5
    T3 -.-> O4
    T2 -.-> O3
    T1 -.-> O2
    T1 -.-> O1
```

## Empat layer TCP/IP

| Layer TCP/IP | Setara OSI | Tugas | Protokol kunci |
|---|---|---|---|
| **Application** | 5–7 | Layanan untuk aplikasi pengguna | HTTP, HTTPS, DNS, FTP, SMTP |
| **Transport** | 4 | Keandalan & pengiriman ujung-ke-ujung | TCP, UDP |
| **Internet** | 3 | Pengalamatan & routing | IP, ICMP, ARP |
| **Network Access** | 1–2 | Akses media fisik | Ethernet, Wi-Fi |

### Application Layer
Menggabungkan tiga layer atas OSI. Di sinilah protokol yang langsung dipakai aplikasi: **HTTP** untuk web, **DNS** untuk penerjemahan nama, **SMTP** untuk email.

### Transport Layer
Tempat **TCP** (andal, berorientasi koneksi) dan **UDP** (cepat, tanpa koneksi) bekerja. Lihat [TCP vs UDP](/transport-aplikasi/tcp-udp).

### Internet Layer
Inti dari "IP" dalam TCP/IP. Menangani **alamat IP** dan **routing** paket antarjaringan. Protokol pendukung: **ICMP** (untuk `ping`), **ARP** (memetakan IP ke MAC).

### Network Access Layer
Menggabungkan layer fisik dan data link OSI — bagaimana data benar-benar dikirim lewat kabel atau udara.

## OSI vs TCP/IP — mana yang dipakai?

- **OSI:** model pengajaran & diagnosis. Lebih detail (7 layer).
- **TCP/IP:** model implementasi nyata. Lebih praktis (4 layer).

Keduanya bukan saingan. Profesional jaringan memakai **kosakata OSI** ("masalah di Layer 2") sambil bekerja dengan **protokol TCP/IP**.

## Studi Kasus: Mengirim email

Saat Anda menekan "Kirim" pada email:

1. **Application:** Aplikasi email memakai SMTP untuk menyusun pesan.
2. **Transport:** TCP memecah pesan jadi segmen dan menjamin semua sampai.
3. **Internet:** IP memberi alamat tujuan & memilih rute.
4. **Network Access:** Ethernet/Wi-Fi mengirim bit ke perangkat berikutnya.

Di sisi penerima, prosesnya berjalan terbalik — dari bawah ke atas.

## Poin Penting

- TCP/IP adalah model 4-layer yang benar-benar menjalankan internet.
- Layer-nya: Application, Transport, Internet, Network Access.
- OSI dipakai untuk belajar/diagnosis; TCP/IP untuk implementasi.
- Protokol kunci: HTTP/DNS (App), TCP/UDP (Transport), IP/ICMP (Internet).

<Quiz
  :questions="[
    {
      q: 'Berapa jumlah layer pada model TCP/IP (versi umum)?',
      options: ['4', '5', '6', '7'],
      answer: 0,
      explain: 'Model TCP/IP umumnya terdiri dari 4 layer.'
    },
    {
      q: 'Protokol IP berada di layer TCP/IP yang mana?',
      options: ['Application', 'Transport', 'Internet', 'Network Access'],
      answer: 2,
      explain: 'IP berada di Internet Layer, yang setara dengan Layer 3 OSI.'
    }
  ]"
/>
