# Routing: Static & Dynamic

<div class="learn-goals">

**Tujuan Belajar**

- Memahami apa itu routing dan routing table.
- Membedakan routing statis dan dinamis.
- Mengenal protokol routing: RIP, OSPF, BGP.

</div>

## Apa itu routing?

**Routing** adalah proses menentukan **jalur terbaik** bagi paket untuk berpindah dari satu jaringan ke jaringan lain. Yang melakukannya adalah [router](/fondasi/perangkat) di [Layer 3](/model-layer/osi), berdasarkan **alamat IP tujuan**.

```mermaid
graph LR
    A[Jaringan A] --> R1[Router 1]
    R1 --> R2[Router 2]
    R2 --> R3[Router 3]
    R3 --> B[Jaringan B]
    style R1 fill:#dbeafe,stroke:#1d4ed8
    style R2 fill:#bfdbfe,stroke:#1d4ed8
    style R3 fill:#93c5fd,stroke:#1d4ed8
```

## Routing Table

Setiap router menyimpan **routing table** — daftar jaringan tujuan dan cara mencapainya:

| Jaringan tujuan | Next hop | Interface |
|---|---|---|
| 192.168.2.0/24 | 10.0.0.2 | eth1 |
| 0.0.0.0/0 (default) | 10.0.0.1 | eth0 |

**Default route** (`0.0.0.0/0`) adalah "jalan keluar" untuk tujuan yang tidak cocok dengan entri lain — biasanya mengarah ke internet.

## Routing Statis

Administrator **memasukkan rute secara manual**.

- **Kelebihan:** sederhana, hemat sumber daya, dapat diprediksi, aman.
- **Kekurangan:** tidak otomatis menyesuaikan saat topologi berubah; merepotkan di jaringan besar.
- **Cocok untuk:** jaringan kecil & stabil.

## Routing Dinamis

Router **saling bertukar informasi** dan menghitung rute secara otomatis dengan protokol routing.

- **Kelebihan:** menyesuaikan otomatis saat jalur putus/berubah; skalabel.
- **Kekurangan:** lebih kompleks, butuh lebih banyak sumber daya.
- **Cocok untuk:** jaringan menengah–besar.

## Protokol routing dinamis

| Protokol | Jenis | Lingkup | Ciri |
|---|---|---|---|
| **RIP** | Distance-vector | Interior (dalam organisasi) | Sederhana, berbasis jumlah hop (maks 15) |
| **OSPF** | Link-state | Interior | Cepat konvergen, berbasis "cost", skalabel |
| **EIGRP** | Hybrid (Cisco) | Interior | Efisien, milik Cisco |
| **BGP** | Path-vector | Exterior (antar-ISP) | Tulang punggung routing internet |

### RIP
Memilih rute berdasarkan **jumlah hop** terkecil. Sederhana tapi terbatas (maks 15 hop) dan lambat. Jarang dipakai di jaringan modern.

### OSPF
Memakai **link-state** — tiap router punya peta lengkap jaringan dan menghitung jalur terbaik berdasarkan **cost** (mis. bandwidth). Cepat, skalabel, populer di jaringan enterprise.

### BGP
Protokol yang **menjalankan internet**. BGP menentukan rute **antar-Autonomous System** (antar-ISP/organisasi besar). Saat Anda mengakses situs di benua lain, BGP-lah yang menentukan jalurnya.

## Interior vs Exterior

```mermaid
graph TD
    subgraph AS1["Autonomous System 1 (ISP A)"]
        O1[OSPF di dalam]
    end
    subgraph AS2["Autonomous System 2 (ISP B)"]
        O2[OSPF di dalam]
    end
    AS1 ==BGP antar-AS==> AS2
```

- **IGP (Interior Gateway Protocol)** — di dalam satu organisasi (RIP, OSPF, EIGRP).
- **EGP (Exterior Gateway Protocol)** — antar-organisasi (BGP).

## Studi Kasus: Rumah vs ISP

- **Router rumah** Anda biasanya cukup pakai **default route** statis ke ISP — tidak butuh protokol dinamis.
- **ISP** mengelola ribuan rute yang terus berubah, jadi memakai **OSPF** di dalam dan **BGP** untuk terhubung ke ISP lain.

## Poin Penting

- Routing menentukan jalur paket antarjaringan berdasarkan IP tujuan.
- Routing table menyimpan tujuan, next hop, dan interface.
- Statis = manual (kecil/stabil); dinamis = otomatis (besar/berubah).
- RIP & OSPF interior; BGP menjalankan routing antar-ISP di internet.

<Quiz
  :questions="[
    {
      q: 'Routing dilakukan oleh perangkat apa dan di layer berapa?',
      options: ['Switch, Layer 2', 'Router, Layer 3', 'Hub, Layer 1', 'Firewall, Layer 7'],
      answer: 1,
      explain: 'Router melakukan routing di Layer 3 berdasarkan IP tujuan.'
    },
    {
      q: 'Protokol routing yang menjadi tulang punggung internet (antar-ISP) adalah?',
      options: ['RIP', 'OSPF', 'BGP', 'EIGRP'],
      answer: 2,
      explain: 'BGP menentukan rute antar-Autonomous System di internet.'
    },
    {
      q: 'Kapan routing statis paling cocok dipakai?',
      options: ['Jaringan besar yang sering berubah', 'Jaringan kecil dan stabil', 'Antar-ISP', 'Data center raksasa'],
      answer: 1,
      explain: 'Routing statis ideal untuk jaringan kecil dan stabil.'
    }
  ]"
/>
