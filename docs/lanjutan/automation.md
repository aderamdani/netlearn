# Network Automation

<div class="learn-goals">

**Tujuan Belajar**

- Memahami mengapa otomatisasi jaringan penting.
- Mengenal pendekatan dan tool otomatisasi umum.
- Memahami konsep Infrastructure as Code & SDN.

</div>

## Mengapa otomatisasi?

Mengonfigurasi ratusan perangkat secara manual itu lambat, melelahkan, dan rawan salah. **Network automation** menggantikan konfigurasi manual dengan **skrip dan tool** — lebih cepat, konsisten, dan dapat diulang.

Manfaat:
- **Konsistensi** — semua perangkat dikonfigurasi sama persis.
- **Kecepatan** — perubahan ke ratusan perangkat dalam sekali jalan.
- **Minim kesalahan manusia.**
- **Dapat diaudit** — perubahan tercatat (mis. di Git).

## Infrastructure as Code (IaC)

**IaC** memperlakukan konfigurasi jaringan/infrastruktur sebagai **kode** yang disimpan, diversioning, dan diterapkan otomatis. Manfaatnya sama seperti kode perangkat lunak: bisa direview, di-rollback, dan diulang.

```mermaid
graph LR
    CODE[File konfigurasi<br/>versi di Git] --> TOOL[Tool otomatisasi]
    TOOL --> D1[Perangkat 1]
    TOOL --> D2[Perangkat 2]
    TOOL --> D3[Perangkat 3]
    style CODE fill:#bfdbfe,stroke:#1d4ed8
```

## Tool & teknologi umum

| Tool/Teknologi | Kegunaan |
|---|---|
| **Ansible** | Otomatisasi konfigurasi banyak perangkat (agentless) |
| **Terraform** | Provisioning infrastruktur cloud (IaC) |
| **Python** | Skrip kustom, pustaka seperti Netmiko/Napalm |
| **REST API** | Mengontrol perangkat/layanan secara terprogram |
| **Git** | Menyimpan & melacak versi konfigurasi |

## API & format data

Otomatisasi modern banyak memakai **API** dengan format data terstruktur:

- **JSON / YAML** — format data yang mudah dibaca mesin & manusia.
- **REST API** — antarmuka standar untuk mengontrol perangkat/layanan lewat HTTP.

Contoh konsep YAML untuk konfigurasi VLAN:

```yaml
vlans:
  - id: 10
    name: HRD
  - id: 20
    name: Keuangan
```

## SDN — Software-Defined Networking

**SDN** memisahkan **control plane** (otak pengambil keputusan) dari **data plane** (yang meneruskan paket). Kontrol terpusat di **controller** yang mengatur banyak perangkat lewat perangkat lunak.

```mermaid
graph TD
    CTRL[SDN Controller<br/>control plane] --> SW1[Switch · data plane]
    CTRL --> SW2[Switch · data plane]
    CTRL --> SW3[Switch · data plane]
    style CTRL fill:#bfdbfe,stroke:#1d4ed8
```

Keuntungan: pengelolaan terpusat, fleksibel, dan mudah diprogram — cocok untuk jaringan besar & data center.

## Studi Kasus: Konfigurasi 50 switch baru

Tanpa otomatisasi: login ke tiap switch satu per satu, ketik konfigurasi manual — berjam-jam dan rawan salah ketik.

Dengan otomatisasi (mis. **Ansible**): tulis satu file konfigurasi (template VLAN, dll), jalankan sekali, dan ke-50 switch terkonfigurasi identik dalam hitungan menit. Konfigurasi disimpan di **Git** sehingga setiap perubahan terlacak.

## Poin Penting

- Otomatisasi menggantikan konfigurasi manual: cepat, konsisten, minim error.
- IaC memperlakukan konfigurasi sebagai kode yang diversioning.
- Tool umum: Ansible, Terraform, Python, REST API, Git.
- SDN memisahkan control plane & data plane untuk kontrol terpusat.

<Quiz
  :questions="[
    {
      q: 'Apa manfaat utama network automation?',
      options: ['Membuat kabel lebih murah', 'Konfigurasi cepat, konsisten, dan minim kesalahan', 'Menghapus kebutuhan IP', 'Mempercepat CPU switch'],
      answer: 1,
      explain: 'Otomatisasi memberi konsistensi, kecepatan, dan mengurangi kesalahan manusia.'
    },
    {
      q: 'Memperlakukan konfigurasi infrastruktur sebagai kode disebut?',
      options: ['SDN', 'Infrastructure as Code (IaC)', 'NAT', 'VLAN'],
      answer: 1,
      explain: 'IaC = Infrastructure as Code.'
    },
    {
      q: 'SDN memisahkan dua hal, yaitu?',
      options: ['IP dan MAC', 'Control plane dan data plane', 'TCP dan UDP', 'LAN dan WAN'],
      answer: 1,
      explain: 'SDN memisahkan control plane (keputusan) dari data plane (penerusan paket).'
    }
  ]"
/>
