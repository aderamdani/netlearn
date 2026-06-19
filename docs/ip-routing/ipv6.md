# IPv6

<div class="learn-goals">

**Tujuan Belajar**

- Memahami alasan munculnya IPv6.
- Membaca dan menyederhanakan alamat IPv6.
- Mengenal jenis alamat IPv6.

</div>

## Mengapa IPv6?

IPv4 hanya punya ~4,3 miliar alamat — dan sudah **habis**. Dengan ledakan perangkat (ponsel, IoT, dll), dunia butuh ruang alamat jauh lebih besar. **IPv6** hadir dengan **128 bit**, memberi sekitar **340 undecillion** (3,4 × 10³⁸) alamat — praktis tak terbatas.

## Struktur IPv6

IPv6 ditulis sebagai **8 grup** 4 digit heksadesimal, dipisah titik dua:

```
2001:0db8:85a3:0000:0000:8a2e:0370:7334
```

| Aspek | IPv4 | IPv6 |
|---|---|---|
| Panjang | 32 bit | 128 bit |
| Notasi | Desimal, titik | Heksadesimal, titik dua |
| Jumlah alamat | ~4,3 miliar | ~3,4 × 10³⁸ |
| Contoh | 192.168.1.1 | 2001:db8::1 |

## Aturan penyederhanaan

IPv6 panjang, tapi bisa diringkas:

1. **Hilangkan nol di depan** tiap grup:
   `0db8` → `db8`, `0000` → `0`.
2. **Ganti satu rangkaian grup nol** berurutan dengan `::` (hanya boleh sekali):

```
2001:0db8:85a3:0000:0000:8a2e:0370:7334
        ↓ hilangkan nol depan
2001:db8:85a3:0:0:8a2e:370:7334
        ↓ ringkas grup nol dengan ::
2001:db8:85a3::8a2e:370:7334
```

## Jenis alamat IPv6

| Jenis | Awalan | Fungsi |
|---|---|---|
| **Global Unicast** | 2000::/3 | Setara IP public, unik global |
| **Link-Local** | fe80::/10 | Komunikasi dalam satu link/segmen |
| **Unique Local** | fc00::/7 | Setara IP private |
| **Multicast** | ff00::/8 | Ke sekelompok perangkat |
| **Loopback** | ::1 | Setara 127.0.0.1 |

> IPv6 **tidak punya broadcast** — fungsinya digantikan oleh multicast.

## Fitur tambahan IPv6

- **Autokonfigurasi (SLAAC)** — perangkat bisa membuat alamatnya sendiri tanpa DHCP.
- **Tanpa NAT** — karena alamat berlimpah, NAT tidak lagi diperlukan (meski ada mekanisme privasi).
- **Header lebih sederhana** — pemrosesan router lebih efisien.

## Transisi IPv4 → IPv6

Migrasi berlangsung bertahap. Mekanisme umum:

- **Dual stack** — perangkat menjalankan IPv4 dan IPv6 bersamaan.
- **Tunneling** — membungkus IPv6 dalam IPv4 (atau sebaliknya).
- **Translation (NAT64)** — menerjemahkan antara keduanya.

## Poin Penting

- IPv6 memakai 128 bit untuk mengatasi habisnya alamat IPv4.
- Ditulis 8 grup heksadesimal; bisa diringkas dengan menghapus nol & memakai `::` sekali.
- Jenis utama: Global Unicast, Link-Local, Unique Local, Multicast.
- IPv6 tidak punya broadcast dan mendukung autokonfigurasi.

<Quiz
  :questions="[
    {
      q: 'Berapa panjang alamat IPv6?',
      options: ['32 bit', '64 bit', '128 bit', '256 bit'],
      answer: 2,
      explain: 'IPv6 menggunakan 128 bit.'
    },
    {
      q: 'Tanda :: dalam IPv6 boleh digunakan berapa kali dalam satu alamat?',
      options: ['Sekali', 'Dua kali', 'Tiga kali', 'Tidak terbatas'],
      answer: 0,
      explain: ':: hanya boleh dipakai sekali agar tidak ambigu.'
    },
    {
      q: 'Fungsi broadcast pada IPv4 digantikan oleh apa di IPv6?',
      options: ['Unicast', 'Multicast', 'Anycast saja', 'Loopback'],
      answer: 1,
      explain: 'IPv6 tidak punya broadcast; multicast menggantikan fungsinya.'
    }
  ]"
/>
