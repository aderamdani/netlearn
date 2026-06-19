# Dasar Keamanan Jaringan (CIA)

<div class="learn-goals">

**Tujuan Belajar**

- Memahami tiga pilar keamanan: CIA Triad.
- Mengenal jenis ancaman umum.
- Memahami prinsip pertahanan berlapis.

</div>

## Mengapa keamanan jaringan?

Jaringan menghubungkan data berharga — dari pesan pribadi sampai data finansial. **Keamanan jaringan** melindungi data dan sistem dari akses tak sah, pencurian, dan kerusakan. Tanpanya, semua manfaat jaringan jadi risiko.

## CIA Triad

Tiga prinsip inti keamanan informasi:

```mermaid
graph TD
    CIA[CIA Triad]
    CIA --> C[Confidentiality<br/>Kerahasiaan]
    CIA --> I[Integrity<br/>Integritas]
    CIA --> A[Availability<br/>Ketersediaan]
    style CIA fill:#bfdbfe,stroke:#1d4ed8
```

| Pilar | Arti | Contoh perlindungan |
|---|---|---|
| **Confidentiality** | Hanya pihak berwenang yang bisa mengakses data | Enkripsi, kontrol akses, password |
| **Integrity** | Data tidak diubah tanpa izin | Hashing, checksum, tanda tangan digital |
| **Availability** | Data & layanan tersedia saat dibutuhkan | Redundansi, backup, proteksi DDoS |

Serangan apa pun pada dasarnya melanggar salah satu dari tiga pilar ini.

## Jenis ancaman umum

| Ancaman | Penjelasan |
|---|---|
| **Malware** | Perangkat lunak jahat: virus, worm, trojan, ransomware |
| **Phishing** | Menipu korban agar memberi data/kredensial |
| **Man-in-the-Middle** | Penyadap menyisip di antara dua pihak |
| **DoS / DDoS** | Membanjiri sistem agar tak bisa diakses |
| **Spoofing** | Memalsukan identitas (IP, MAC, email) |
| **Brute force** | Mencoba banyak password sampai tembus |

Ancaman-ancaman ini dibahas detail di [Serangan & Mitigasi](/keamanan/serangan).

## Konsep AAA

Kerangka kontrol akses yang umum:

- **Authentication** — membuktikan **siapa** Anda (password, OTP, biometrik).
- **Authorization** — menentukan **apa** yang boleh Anda akses.
- **Accounting** — mencatat **apa** yang Anda lakukan (log/audit).

## Pertahanan berlapis (Defense in Depth)

Tidak ada satu solusi tunggal yang cukup. Keamanan dibangun **berlapis**, sehingga jika satu lapis tembus, lapis lain masih melindungi:

```mermaid
graph LR
    INET[Internet] --> FW[Firewall]
    FW --> IDS[IDS/IPS]
    IDS --> SEG[Segmentasi VLAN]
    SEG --> AUTH[Autentikasi kuat]
    AUTH --> ENC[Enkripsi data]
    ENC --> DATA[(Data)]
    style DATA fill:#bfdbfe,stroke:#1d4ed8
```

## Prinsip dasar yang baik

- **Least privilege** — beri hak akses seminimal yang diperlukan.
- **Update rutin** — tutup celah keamanan dengan patch.
- **Password kuat + MFA** — autentikasi berlapis.
- **Backup** — pulih cepat dari serangan (mis. ransomware).
- **Edukasi pengguna** — manusia sering jadi titik terlemah.

## Poin Penting

- Tiga pilar keamanan: Confidentiality, Integrity, Availability (CIA).
- Ancaman umum: malware, phishing, MITM, DoS/DDoS, spoofing.
- AAA: Authentication, Authorization, Accounting.
- Terapkan pertahanan berlapis & prinsip least privilege.

<Quiz
  :questions="[
    {
      q: 'Apa kepanjangan CIA Triad dalam keamanan?',
      options: ['Control, Identity, Access', 'Confidentiality, Integrity, Availability', 'Cipher, Internet, Authentication', 'Connect, Inspect, Allow'],
      answer: 1,
      explain: 'CIA = Confidentiality, Integrity, Availability.'
    },
    {
      q: 'Serangan yang membanjiri sistem agar tidak bisa diakses melanggar pilar?',
      options: ['Confidentiality', 'Integrity', 'Availability', 'Authentication'],
      answer: 2,
      explain: 'DoS/DDoS menyerang Availability (ketersediaan layanan).'
    },
    {
      q: 'Prinsip memberi hak akses seminimal mungkin disebut?',
      options: ['Defense in depth', 'Least privilege', 'Multi-factor', 'Redundansi'],
      answer: 1,
      explain: 'Least privilege = beri akses hanya sebatas yang dibutuhkan.'
    }
  ]"
/>
