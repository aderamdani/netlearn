# Enkapsulasi Data

<div class="learn-goals">

**Tujuan Belajar**

- Memahami proses enkapsulasi dan dekapsulasi data.
- Mengenal istilah PDU: segment, packet, frame, bit.
- Memahami peran header di tiap layer.

</div>

## Apa itu enkapsulasi?

**Enkapsulasi** adalah proses "membungkus" data dengan informasi tambahan (**header**, kadang **trailer**) di tiap layer saat data turun dari aplikasi menuju kabel. Setiap layer menambahkan informasinya sendiri agar layer yang sama di sisi penerima bisa membacanya.

Analogi: mengirim surat. Isi surat dibungkus amplop (header), amplop dimasukkan ke kotak pos, kotak diangkut truk. Tiap "lapisan" menambah informasi pengiriman tanpa mengubah isi surat.

## Istilah unit data (PDU)

Di tiap layer, unit datanya punya nama berbeda — disebut **PDU (Protocol Data Unit)**:

| Layer | Nama PDU | Ditambahkan |
|---|---|---|
| Application | **Data** | Isi sebenarnya |
| Transport | **Segment** | Header TCP/UDP (port) |
| Network | **Packet** | Header IP (alamat IP) |
| Data Link | **Frame** | Header + trailer (MAC, FCS) |
| Physical | **Bit** | Sinyal 0/1 di media |

## Proses enkapsulasi (pengirim)

```mermaid
graph TD
    D[Data aplikasi] -->|+ Header Transport| S[Segment]
    S -->|+ Header IP| P[Packet]
    P -->|+ Header & Trailer MAC| F[Frame]
    F -->|diubah jadi sinyal| B[Bit di media]
    style D fill:#dbeafe,stroke:#1d4ed8
    style B fill:#60a5fa,stroke:#1d4ed8
```

Setiap turun satu layer, satu "amplop" baru ditambahkan.

## Proses dekapsulasi (penerima)

Di sisi penerima, proses berjalan **terbalik**: bit dirakit jadi frame, header dibuka satu per satu sampai tersisa data asli yang diberikan ke aplikasi.

```mermaid
graph TD
    B[Bit diterima] -->|baca & buang header MAC| P[Packet]
    P -->|baca & buang header IP| S[Segment]
    S -->|baca & buang header Transport| D[Data aplikasi]
    style B fill:#60a5fa,stroke:#1d4ed8
    style D fill:#dbeafe,stroke:#1d4ed8
```

## Apa isi header tiap layer?

- **Transport (segment):** port sumber & tujuan, nomor urut, kontrol (untuk TCP).
- **Network (packet):** IP sumber & tujuan, TTL (Time To Live).
- **Data Link (frame):** MAC sumber & tujuan, FCS (pemeriksa error).

Header inilah yang memungkinkan tiap layer melakukan tugasnya — port mengarahkan ke aplikasi yang benar, IP mengarahkan antarjaringan, MAC mengarahkan dalam jaringan lokal.

## Poin Penting

- Enkapsulasi = menambah header tiap layer saat data turun ke media.
- Dekapsulasi = membuka header tiap layer saat data naik ke aplikasi.
- PDU per layer: Data → Segment → Packet → Frame → Bit.
- Header membawa info penting: port, IP, MAC.

<Quiz
  :questions="[
    {
      q: 'Unit data di Layer Network (Layer 3) disebut?',
      options: ['Segment', 'Packet', 'Frame', 'Bit'],
      answer: 1,
      explain: 'Di Layer 3 (Network), PDU disebut packet karena ditambahi header IP.'
    },
    {
      q: 'Proses membuka header layer demi layer di sisi penerima disebut?',
      options: ['Enkapsulasi', 'Dekapsulasi', 'Routing', 'Switching'],
      answer: 1,
      explain: 'Dekapsulasi adalah kebalikan enkapsulasi — membuka header di penerima.'
    },
    {
      q: 'Header yang berisi MAC address sumber dan tujuan ditambahkan di layer?',
      options: ['Transport', 'Network', 'Data Link', 'Application'],
      answer: 2,
      explain: 'MAC address ada di header frame Layer 2 (Data Link).'
    }
  ]"
/>
