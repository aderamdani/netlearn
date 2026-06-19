# Topologi Jaringan

<div class="learn-goals">

**Tujuan Belajar**

- Memahami berbagai bentuk susunan (topologi) jaringan.
- Mengetahui kelebihan dan kekurangan tiap topologi.
- Memilih topologi yang tepat sesuai kebutuhan.

</div>

## Apa itu topologi?

**Topologi** adalah cara perangkat-perangkat dalam jaringan disusun dan dihubungkan satu sama lain. Pemilihan topologi memengaruhi biaya, keandalan, dan kemudahan perawatan.

Ada dua sudut pandang:

- **Topologi fisik** — bagaimana kabel dan perangkat disusun secara nyata.
- **Topologi logis** — bagaimana data sebenarnya mengalir.

## Topologi Bus

Semua perangkat terhubung ke **satu kabel tulang punggung** (backbone).

```mermaid
graph LR
    A[PC 1] --- BUS((Backbone))
    B[PC 2] --- BUS
    C[PC 3] --- BUS
    D[PC 4] --- BUS
```

- **Kelebihan:** murah, hemat kabel.
- **Kekurangan:** jika backbone putus, seluruh jaringan mati; sulit melacak masalah. Sudah jarang dipakai.

## Topologi Star (Bintang)

Semua perangkat terhubung ke **satu titik pusat** (switch/hub). Ini topologi paling umum di LAN modern.

```mermaid
graph TD
    SW{{Switch}}
    SW --- A[PC 1]
    SW --- B[PC 2]
    SW --- C[PC 3]
    SW --- D[Printer]
```

- **Kelebihan:** mudah dikelola; jika satu kabel putus, hanya satu perangkat terdampak.
- **Kekurangan:** jika titik pusat (switch) mati, seluruh jaringan mati.

## Topologi Ring (Cincin)

Setiap perangkat terhubung ke dua tetangganya membentuk lingkaran. Data berjalan satu arah (atau dua arah pada dual-ring).

```mermaid
graph LR
    A[PC 1] --> B[PC 2] --> C[PC 3] --> D[PC 4] --> A
```

- **Kelebihan:** performa stabil pada beban tinggi.
- **Kekurangan:** satu node putus bisa mengganggu seluruh cincin (kecuali ada redundansi).

## Topologi Mesh

Setiap perangkat terhubung ke banyak (atau semua) perangkat lain.

```mermaid
graph TD
    A[Node A] --- B[Node B]
    A --- C[Node C]
    A --- D[Node D]
    B --- C
    B --- D
    C --- D
```

- **Kelebihan:** sangat andal — banyak jalur cadangan. Dipakai di backbone internet.
- **Kekurangan:** mahal, butuh banyak kabel/port. Full mesh jarang untuk jaringan besar.

## Topologi Tree & Hybrid

- **Tree (pohon):** gabungan beberapa star yang terhubung hierarkis — umum di jaringan kampus/perusahaan besar.
- **Hybrid:** kombinasi beberapa topologi sesuai kebutuhan nyata. Hampir semua jaringan besar adalah hybrid.

## Tabel perbandingan

| Topologi | Keandalan | Biaya | Skalabilitas | Pemakaian umum |
|---|---|---|---|---|
| Bus | Rendah | Murah | Buruk | Hampir tidak dipakai |
| Star | Sedang | Sedang | Baik | LAN modern |
| Ring | Sedang | Sedang | Sedang | Jaringan lama, MAN tertentu |
| Mesh | Sangat tinggi | Mahal | Baik | Backbone, jaringan kritis |
| Tree | Tinggi | Sedang | Sangat baik | Kampus, perusahaan |

## Studi Kasus: Memilih topologi untuk kantor baru

Sebuah startup membuka kantor dengan 30 karyawan dalam satu lantai. Pilihan paling masuk akal adalah **star** — semua komputer ke satu switch utama. Murah, mudah dikelola, dan bila kelak berkembang ke beberapa lantai, tinggal dikembangkan menjadi **tree** (switch tiap lantai terhubung ke switch inti).

## Poin Penting

- Topologi = susunan koneksi antar perangkat.
- Star paling umum untuk LAN modern karena mudah dikelola.
- Mesh paling andal tapi mahal — dipakai di backbone kritis.
- Jaringan besar biasanya hybrid/tree.

<Quiz
  :questions="[
    {
      q: 'Topologi apa yang paling umum dipakai di LAN modern?',
      options: ['Bus', 'Star', 'Ring', 'Mesh'],
      answer: 1,
      explain: 'Star paling umum karena mudah dikelola dan tahan terhadap kerusakan satu kabel.'
    },
    {
      q: 'Kelemahan utama topologi star adalah?',
      options: ['Boros kabel', 'Jika titik pusat mati, seluruh jaringan mati', 'Sulit ditambah perangkat', 'Tidak bisa pakai switch'],
      answer: 1,
      explain: 'Karena semua perangkat bergantung pada titik pusat (switch).'
    },
    {
      q: 'Topologi mana yang paling andal karena punya banyak jalur cadangan?',
      options: ['Bus', 'Ring', 'Mesh', 'Star'],
      answer: 2,
      explain: 'Mesh menghubungkan banyak node sehingga ada banyak jalur alternatif.'
    }
  ]"
/>
