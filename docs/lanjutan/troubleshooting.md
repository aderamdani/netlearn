# Troubleshooting & Tools

<div class="learn-goals">

**Tujuan Belajar**

- Memahami pendekatan sistematis troubleshooting jaringan.
- Mengenal tool diagnosa penting dan kegunaannya.
- Membaca hasil ping, traceroute, dan lainnya.

</div>

## Pendekatan sistematis

Saat jaringan bermasalah, jangan menebak acak. Gunakan kerangka berlapis [OSI](/model-layer/osi) dari bawah ke atas:

```mermaid
graph TD
    L1[1. Fisik: kabel & lampu link?] --> L2[2. Data Link: switch & VLAN?]
    L2 --> L3[3. Network: IP, gateway, ping?]
    L3 --> L4[4. Transport: port terbuka?]
    L4 --> L7[5. Aplikasi: DNS & layanan?]
    style L1 fill:#dbeafe,stroke:#1d4ed8
    style L7 fill:#93c5fd,stroke:#1d4ed8
```

## Tool diagnosa penting

| Tool | Fungsi |
|---|---|
| **ping** | Cek apakah host bisa dijangkau & latency-nya |
| **traceroute / tracert** | Lihat jalur (hop) ke tujuan |
| **ipconfig / ifconfig / ip** | Lihat konfigurasi IP perangkat |
| **nslookup / dig** | Uji resolusi DNS |
| **netstat / ss** | Lihat koneksi & port aktif |
| **arp** | Lihat tabel ARP (IP ↔ MAC) |
| **Wireshark** | Tangkap & analisis paket secara mendalam |
| **nmap** | Pindai host & port terbuka |

## ping

Mengirim paket ICMP untuk menguji konektivitas:

```bash
ping 8.8.8.8
```

```
Reply from 8.8.8.8: bytes=32 time=15ms TTL=117
```

- **Reply** → host terjangkau.
- **time** → latency (makin kecil makin baik).
- **Request timed out** → host tidak menjawab.

Urutan diagnosa umum: ping `127.0.0.1` (cek diri sendiri) → ping gateway → ping IP publik (8.8.8.8) → ping nama domain (cek DNS).

## traceroute

Menampilkan tiap **hop** router menuju tujuan:

```bash
traceroute google.com
```

Berguna menemukan **di titik mana** koneksi tersendat atau putus.

## nslookup / dig

Menguji apakah DNS bekerja:

```bash
nslookup netlearn.vertexdata.web.id
```

Jika ping ke IP berhasil tapi ke nama domain gagal → masalah ada di [DNS](/transport-aplikasi/dns).

## Wireshark

**Packet analyzer** yang menangkap dan menampilkan isi tiap paket. Sangat kuat untuk:
- Melihat handshake TCP secara nyata.
- Mendiagnosa masalah protokol.
- Belajar bagaimana protokol bekerja di lapangan.

## Studi Kasus: "Internet saya mati"

Diagnosa bertahap:
1. **ping 127.0.0.1** → OK? berarti TCP/IP perangkat sehat.
2. **ping gateway (192.168.1.1)** → gagal? masalah di LAN/kabel/Wi-Fi.
3. **ping 8.8.8.8** → gagal tapi gateway OK? masalah di koneksi ISP.
4. **ping google.com** → gagal tapi 8.8.8.8 OK? masalah **DNS**.

Dengan empat langkah ini, Anda mempersempit masalah dengan cepat — bukan menebak.

## Poin Penting

- Troubleshoot berlapis dari bawah (fisik) ke atas (aplikasi).
- ping cek konektivitas; traceroute lihat jalur; nslookup uji DNS.
- Pola ping bertahap (loopback → gateway → IP publik → domain) mempersempit masalah.
- Wireshark untuk analisis paket mendalam.

<Quiz
  :questions="[
    {
      q: 'Tool apa yang dipakai untuk melihat jalur (hop) menuju tujuan?',
      options: ['ping', 'traceroute', 'nslookup', 'netstat'],
      answer: 1,
      explain: 'traceroute/tracert menampilkan tiap hop router menuju tujuan.'
    },
    {
      q: 'Jika ping ke 8.8.8.8 berhasil tapi ke nama domain gagal, masalahnya di?',
      options: ['Kabel', 'DNS', 'Firewall CPU', 'RAM'],
      answer: 1,
      explain: 'Konektivitas IP OK tapi resolusi nama gagal menandakan masalah DNS.'
    },
    {
      q: 'Tool untuk menangkap dan menganalisis paket secara mendalam adalah?',
      options: ['Wireshark', 'ipconfig', 'arp', 'ping'],
      answer: 0,
      explain: 'Wireshark adalah packet analyzer yang menangkap isi paket.'
    }
  ]"
/>
