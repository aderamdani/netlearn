# Lab Praktik

<div class="learn-goals">

**Tujuan Belajar**

- Mengetahui tool untuk berlatih jaringan tanpa perangkat fisik.
- Memiliki daftar latihan bertingkat untuk dipraktikkan.
- Memahami cara men-deploy wiki ini sendiri (praktik DNS & cloud nyata).

</div>

## Belajar dengan praktik

Teori tanpa praktik mudah dilupakan. Untungnya, Anda bisa membangun dan menguji jaringan **tanpa membeli perangkat** dengan simulator.

## Tool simulasi jaringan

| Tool | Keterangan |
|---|---|
| **Cisco Packet Tracer** | Simulator resmi Cisco, gratis, ramah pemula. Ideal untuk belajar. |
| **GNS3** | Emulator memakai image OS asli, lebih realistis, untuk tingkat lanjut. |
| **EVE-NG** | Emulator profesional untuk topologi kompleks. |
| **VirtualBox + VM** | Bangun jaringan antar mesin virtual. |

> Mulai dari **Packet Tracer** jika Anda pemula — paling mudah dipasang dan dipelajari.

## Latihan bertingkat

### Tingkat dasar
1. Hubungkan 2 PC dengan satu kabel, atur IP statis, lalu uji `ping`.
2. Tambahkan switch, hubungkan 4 PC dalam satu LAN, uji komunikasi.
3. Atur DHCP di router agar PC mendapat IP otomatis.

### Tingkat menengah
4. Buat 2 [VLAN](/data-link/vlan) di satu switch dan uji isolasi antar-VLAN.
5. Konfigurasi inter-VLAN routing (router-on-a-stick).
6. Terapkan [subnetting](/ip-routing/subnetting): bagi satu jaringan jadi beberapa subnet.
7. Atur [static routing](/ip-routing/routing) antara dua router.

### Tingkat lanjut
8. Konfigurasi **OSPF** antar beberapa router.
9. Terapkan **NAT/PAT** agar LAN bisa "ke internet".
10. Tambahkan **ACL/firewall** untuk membatasi akses antar-segmen.
11. Rancang ulang [studi kasus kantor 3 lantai](/ip-routing/studi-kasus) secara lengkap.

## Praktik nyata: Deploy wiki ini ke Vercel

Wiki NetLearn ini sendiri adalah latihan nyata tentang [DNS](/transport-aplikasi/dns) dan [cloud](/lanjutan/cloud). Berikut cara men-deploy-nya ke subdomain `netlearn.vertexdata.web.id`.

### Prasyarat
- Node.js 20 + pnpm terpasang.
- Akun GitHub & Vercel.
- Akses ke panel DNS `vertexdata.web.id`.

### Langkah 1 — Jalankan & build lokal

```bash
pnpm install
pnpm dev        # buka http://localhost:5173 untuk pratinjau
pnpm build      # hasil build di docs/.vitepress/dist
```

### Langkah 2 — Push ke GitHub

```bash
git init
git add .
git commit -m "NetLearn: wiki jaringan"
git branch -M main
git remote add origin https://github.com/USERNAME/netlearn.git
git push -u origin main
```

### Langkah 3 — Hubungkan ke Vercel
1. Buka [vercel.com](https://vercel.com) → **Add New Project**.
2. Import repo `netlearn` dari GitHub.
3. Vercel membaca `vercel.json` otomatis:
   - Build command: `pnpm build`
   - Output directory: `docs/.vitepress/dist`
4. Klik **Deploy**. Setelah selesai, situs aktif di domain `*.vercel.app`.

### Langkah 4 — Pasang subdomain
1. Di Vercel: **Project Settings → Domains** → tambahkan `netlearn.vertexdata.web.id`.
2. Vercel menampilkan target CNAME.
3. Di panel DNS `vertexdata.web.id`, tambahkan:

   ```
   Type:  CNAME
   Name:  netlearn
   Value: cname.vercel-dns.com
   ```

4. Tunggu propagasi DNS. Vercel menerbitkan sertifikat **HTTPS** otomatis (lihat [HTTP & TLS](/transport-aplikasi/http-tls)).

### Verifikasi (pakai ilmu troubleshooting!)

```bash
nslookup netlearn.vertexdata.web.id   # cek DNS sudah mengarah
ping netlearn.vertexdata.web.id        # cek dapat dijangkau
```

Jika `nslookup` belum menunjukkan target Vercel, berarti DNS masih propagasi — tunggu beberapa saat. Lihat [Troubleshooting](/lanjutan/troubleshooting).

## Poin Penting

- Berlatih jaringan tanpa perangkat fisik lewat Packet Tracer / GNS3.
- Ikuti latihan bertingkat: dasar → menengah → lanjut.
- Men-deploy wiki ini adalah praktik nyata DNS, cloud, dan TLS.
- Gunakan `nslookup` & `ping` untuk memverifikasi deploy.

<Quiz
  :questions="[
    {
      q: 'Simulator jaringan yang paling ramah untuk pemula adalah?',
      options: ['EVE-NG', 'Cisco Packet Tracer', 'Kernel Linux', 'Wireshark'],
      answer: 1,
      explain: 'Cisco Packet Tracer paling mudah dipasang dan dipelajari untuk pemula.'
    },
    {
      q: 'Untuk mengarahkan subdomain ke Vercel, record DNS yang ditambahkan adalah?',
      options: ['Record A ke localhost', 'Record CNAME ke cname.vercel-dns.com', 'Record MX', 'Record TXT'],
      answer: 1,
      explain: 'Subdomain diarahkan dengan CNAME ke cname.vercel-dns.com.'
    }
  ]"
/>
