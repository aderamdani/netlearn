# Cloud Networking

<div class="learn-goals">

**Tujuan Belajar**

- Memahami konsep jaringan di lingkungan cloud.
- Mengenal VPC, subnet cloud, dan security group.
- Memahami bagaimana konsep jaringan klasik dipetakan ke cloud.

</div>

## Jaringan di era cloud

Saat aplikasi pindah ke cloud (AWS, Google Cloud, Azure), konsep jaringan tidak hilang — justru menjadi **virtual**. Anda tetap merancang subnet, routing, dan firewall, tapi semuanya didefinisikan lewat **perangkat lunak**, bukan kabel fisik.

## VPC — Virtual Private Cloud

**VPC** adalah jaringan privat virtual milik Anda di dalam cloud — setara dengan memiliki "data center virtual" sendiri. Di dalam VPC, Anda menentukan rentang IP, subnet, dan aturan lalu lintas.

```mermaid
graph TD
    VPC["VPC · 10.0.0.0/16"]
    VPC --> PUB["Subnet Publik<br/>10.0.1.0/24"]
    VPC --> PRIV["Subnet Privat<br/>10.0.2.0/24"]
    PUB --> WEB[Web Server]
    PRIV --> DB[(Database)]
    style VPC fill:#bfdbfe,stroke:#1d4ed8
```

## Subnet publik vs privat di cloud

| Subnet | Akses | Isi tipikal |
|---|---|---|
| **Publik** | Bisa diakses dari internet | Web server, load balancer |
| **Privat** | Hanya dari dalam VPC | Database, server aplikasi |

Polanya sama dengan [DMZ](/keamanan/firewall) klasik: layanan publik di depan, data sensitif di belakang.

## Konsep cloud ↔ jaringan klasik

| Konsep klasik | Padanan cloud |
|---|---|
| Subnetting ([CIDR](/ip-routing/subnetting)) | Subnet VPC (pakai CIDR juga) |
| [Firewall](/keamanan/firewall) | Security Group & Network ACL |
| [Router](/ip-routing/routing) | Route Table VPC |
| Gateway internet | Internet Gateway / NAT Gateway |
| [VPN](/keamanan/vpn) | VPN Gateway / Direct Connect |

Apa yang Anda pelajari di bab-bab sebelumnya **langsung berlaku** di cloud — hanya wujudnya yang virtual.

## Security Group

**Security group** adalah firewall virtual di tingkat instance (server). Anda menentukan aturan **inbound** dan **outbound** berdasarkan port & sumber. Contoh aturan inbound untuk web server:

| Tipe | Port | Sumber |
|---|---|---|
| HTTPS | 443 | 0.0.0.0/0 (mana saja) |
| SSH | 22 | IP kantor saja |

## Load Balancer

**Load balancer** membagi lalu lintas masuk ke beberapa server agar tidak ada satu server yang kelebihan beban — kunci untuk skalabilitas dan ketersediaan tinggi.

```mermaid
graph TD
    U[Pengguna] --> LB{Load Balancer}
    LB --> S1[Server 1]
    LB --> S2[Server 2]
    LB --> S3[Server 3]
    style LB fill:#bfdbfe,stroke:#1d4ed8
```

## Hubungan dengan deploy NetLearn

Saat wiki ini di-deploy ke **Vercel**, Anda memakai cloud networking tanpa sadar: Vercel menjalankannya di infrastruktur global, mengatur load balancing, sertifikat TLS, dan routing — Anda tinggal mengarahkan [DNS](/transport-aplikasi/dns). Lihat [Lab Praktik](/lanjutan/lab).

## Poin Penting

- Di cloud, jaringan menjadi virtual tapi konsepnya sama.
- VPC = jaringan privat virtual Anda; berisi subnet publik & privat.
- Konsep klasik (subnet, firewall, router, VPN) punya padanan cloud langsung.
- Security group = firewall per-instance; load balancer membagi beban.

<Quiz
  :questions="[
    {
      q: 'Apa itu VPC dalam cloud?',
      options: ['Jenis kabel', 'Jaringan privat virtual milik Anda di cloud', 'Protokol routing', 'Alat enkripsi'],
      answer: 1,
      explain: 'VPC (Virtual Private Cloud) adalah jaringan privat virtual Anda di cloud.'
    },
    {
      q: 'Database sensitif sebaiknya ditempatkan di subnet?',
      options: ['Publik', 'Privat', 'DMZ internet', 'Broadcast'],
      answer: 1,
      explain: 'Subnet privat tidak bisa diakses langsung dari internet, cocok untuk database.'
    },
    {
      q: 'Komponen yang membagi lalu lintas masuk ke beberapa server adalah?',
      options: ['Security group', 'Load balancer', 'Route table', 'NAT gateway'],
      answer: 1,
      explain: 'Load balancer mendistribusikan lalu lintas ke beberapa server.'
    }
  ]"
/>
