# Spanning Tree Protocol (STP)

<div class="learn-goals">

**Tujuan Belajar**

- Memahami masalah loop pada jaringan switch.
- Memahami cara STP mencegah loop.
- Mengenal istilah root bridge, port states, dan RSTP.

</div>

## Masalah: loop pada Layer 2

Untuk keandalan, jaringan sering punya **jalur redundan** (koneksi cadangan antar-switch). Tapi di Layer 2, jalur ganda menciptakan **loop** yang sangat berbahaya:

```mermaid
graph TD
    SW1{{Switch 1}} --- SW2{{Switch 2}}
    SW2 --- SW3{{Switch 3}}
    SW3 --- SW1
    style SW1 fill:#dbeafe,stroke:#1d4ed8
```

Tanpa pencegahan, frame broadcast akan berputar tanpa henti dalam lingkaran ini — disebut **broadcast storm** — yang bisa melumpuhkan seluruh jaringan dalam hitungan detik.

## Solusi: Spanning Tree Protocol

**STP (IEEE 802.1D)** secara otomatis mendeteksi loop dan **memblokir** jalur redundan, menyisakan satu jalur aktif bebas-loop. Jika jalur utama putus, STP mengaktifkan jalur cadangan yang tadinya diblokir.

Hasilnya: redundansi **tanpa** loop.

## Cara kerja STP (garis besar)

1. **Pilih Root Bridge** — satu switch jadi "akar" pohon, dipilih berdasarkan **Bridge ID** terendah (priority + MAC).
2. **Tentukan jalur terbaik** — tiap switch menghitung jalur biaya terendah menuju root.
3. **Blokir jalur berlebih** — port yang membentuk loop di-set ke status **blocking**.

```mermaid
graph TD
    ROOT{{Root Bridge}} --- SW2{{Switch 2}}
    ROOT --- SW3{{Switch 3}}
    SW2 -. diblokir .- SW3
    style ROOT fill:#bfdbfe,stroke:#1d4ed8
```

Garis putus-putus = jalur yang diblokir STP untuk mencegah loop.

## Status port STP

| Status | Arti |
|---|---|
| **Blocking** | Tidak meneruskan data (cegah loop). |
| **Listening** | Bersiap, belum meneruskan. |
| **Learning** | Belajar MAC, bersiap meneruskan. |
| **Forwarding** | Meneruskan data normal. |
| **Disabled** | Mati. |

## RSTP — versi lebih cepat

STP klasik butuh ~30–50 detik untuk konvergensi (pulih setelah perubahan). **RSTP (Rapid STP, 802.1w)** mempercepatnya jadi beberapa detik. RSTP kini jadi standar de facto di switch modern.

## Studi Kasus: Kantor dengan switch berlebih

Tim IT memasang kabel cadangan antara dua switch lantai untuk jaga-jaga bila satu kabel putus. Tanpa STP, kabel cadangan ini langsung menciptakan loop dan broadcast storm. Dengan STP aktif (umumnya default di switch managed), kabel cadangan otomatis diblokir, dan baru diaktifkan bila kabel utama putus — memberi redundansi yang aman.

## Poin Penting

- Jalur redundan di Layer 2 bisa menyebabkan loop & broadcast storm.
- STP mencegah loop dengan memblokir jalur berlebih, menyisakan satu jalur aktif.
- STP memilih Root Bridge berdasarkan Bridge ID terendah.
- RSTP adalah versi modern yang jauh lebih cepat pulih.

<Quiz
  :questions="[
    {
      q: 'Masalah apa yang dicegah oleh STP?',
      options: ['Kekurangan IP', 'Loop dan broadcast storm di Layer 2', 'Serangan virus', 'Kabel putus'],
      answer: 1,
      explain: 'STP mencegah loop yang menyebabkan broadcast storm pada jaringan switch.'
    },
    {
      q: 'Bagaimana STP mencegah loop?',
      options: ['Mematikan semua switch', 'Memblokir jalur redundan, menyisakan satu jalur aktif', 'Menghapus VLAN', 'Mengganti kabel'],
      answer: 1,
      explain: 'STP memblokir port yang membentuk loop dan menyisakan satu jalur bebas-loop.'
    },
    {
      q: 'Versi STP yang jauh lebih cepat konvergensinya adalah?',
      options: ['VTP', 'RSTP', 'OSPF', 'ARP'],
      answer: 1,
      explain: 'RSTP (Rapid STP, 802.1w) pulih dalam hitungan detik.'
    }
  ]"
/>
