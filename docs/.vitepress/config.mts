import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

// https://vitepress.dev/reference/site-config
export default withMermaid(
  defineConfig({
    lang: 'id-ID',
    title: 'NetLearn',
    description:
      'Wiki pembelajaran jaringan komputer dari nol sampai mahir — Bahasa Indonesia. OSI, TCP/IP, fiber optic, VSAT, routing, dan keamanan.',

    cleanUrls: true,
    lastUpdated: true,
    ignoreDeadLinks: true,

    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
      ['meta', { name: 'theme-color', content: '#1d4ed8' }],
      ['meta', { name: 'author', content: 'VertexData' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:title', content: 'NetLearn — Belajar Jaringan Komputer' }],
      [
        'meta',
        {
          property: 'og:description',
          content:
            'Wiki jaringan komputer komprehensif dalam Bahasa Indonesia: dari konsep dasar sampai fiber optic, VSAT, routing, dan keamanan.',
        },
      ],
      ['meta', { property: 'og:url', content: 'https://netlearn.vertexdata.web.id' }],
    ],

    themeConfig: {
      logo: '/logo.svg',
      siteTitle: 'NetLearn',

      nav: [
        { text: 'Beranda', link: '/' },
        { text: 'Mulai Belajar', link: '/fondasi/pengantar' },
        {
          text: 'Materi',
          items: [
            { text: 'Fondasi', link: '/fondasi/pengantar' },
            { text: 'Model & Layer', link: '/model-layer/osi' },
            { text: 'Media Transmisi', link: '/media-transmisi/pengantar' },
            { text: 'Data Link & Switching', link: '/data-link/ethernet' },
            { text: 'IP & Routing', link: '/ip-routing/ipv4' },
            { text: 'Transport & Aplikasi', link: '/transport-aplikasi/tcp-udp' },
            { text: 'Keamanan', link: '/keamanan/dasar' },
            { text: 'Lanjutan', link: '/lanjutan/troubleshooting' },
          ],
        },
        { text: 'Referensi', link: '/referensi/' },
        { text: 'Glosarium', link: '/lanjutan/glosarium' },
      ],

      sidebar: [
        {
          text: 'Bagian 0 — Fondasi',
          collapsed: false,
          items: [
            { text: 'Pengantar Jaringan', link: '/fondasi/pengantar' },
            { text: 'Sejarah Singkat Internet', link: '/fondasi/sejarah' },
            { text: 'Jenis Jaringan (LAN/WAN/MAN/PAN)', link: '/fondasi/jenis-jaringan' },
            { text: 'Topologi Jaringan', link: '/fondasi/topologi' },
            { text: 'Perangkat Jaringan', link: '/fondasi/perangkat' },
          ],
        },
        {
          text: 'Bagian 1 — Model & Layer',
          collapsed: false,
          items: [
            { text: 'Model OSI 7 Layer', link: '/model-layer/osi' },
            { text: 'Model TCP/IP', link: '/model-layer/tcp-ip' },
            { text: 'Enkapsulasi Data', link: '/model-layer/enkapsulasi' },
            { text: 'Studi Kasus: Perjalanan Paket', link: '/model-layer/studi-kasus' },
          ],
        },
        {
          text: 'Bagian 2 — Media Transmisi',
          collapsed: false,
          items: [
            { text: 'Pengantar Media Transmisi', link: '/media-transmisi/pengantar' },
            { text: 'Kabel Tembaga (UTP/STP/Coaxial)', link: '/media-transmisi/kabel-tembaga' },
            { text: 'Fiber Optic', link: '/media-transmisi/fiber-optic' },
            { text: 'Wireless (WiFi & Radio)', link: '/media-transmisi/wireless' },
            { text: 'VSAT & Komunikasi Satelit', link: '/media-transmisi/vsat' },
            { text: 'Studi Kasus: Pilih Media yang Tepat', link: '/media-transmisi/studi-kasus' },
          ],
        },
        {
          text: 'Bagian 3 — Data Link & Switching',
          collapsed: false,
          items: [
            { text: 'Ethernet & MAC Address', link: '/data-link/ethernet' },
            { text: 'Switching', link: '/data-link/switching' },
            { text: 'VLAN', link: '/data-link/vlan' },
            { text: 'Spanning Tree Protocol', link: '/data-link/stp' },
          ],
        },
        {
          text: 'Bagian 4 — IP & Routing',
          collapsed: false,
          items: [
            { text: 'IPv4: Struktur & Kelas', link: '/ip-routing/ipv4' },
            { text: 'Subnetting & CIDR', link: '/ip-routing/subnetting' },
            { text: 'IPv6', link: '/ip-routing/ipv6' },
            { text: 'Routing: Static & Dynamic', link: '/ip-routing/routing' },
            { text: 'NAT & PAT', link: '/ip-routing/nat' },
            { text: 'Studi Kasus: Desain IP Kantor', link: '/ip-routing/studi-kasus' },
          ],
        },
        {
          text: 'Bagian 5 — Transport & Aplikasi',
          collapsed: false,
          items: [
            { text: 'TCP vs UDP', link: '/transport-aplikasi/tcp-udp' },
            { text: 'Port & Socket', link: '/transport-aplikasi/port-socket' },
            { text: 'DNS', link: '/transport-aplikasi/dns' },
            { text: 'DHCP', link: '/transport-aplikasi/dhcp' },
            { text: 'HTTP, HTTPS & TLS', link: '/transport-aplikasi/http-tls' },
          ],
        },
        {
          text: 'Bagian 6 — Keamanan Jaringan',
          collapsed: false,
          items: [
            { text: 'Dasar Keamanan (CIA)', link: '/keamanan/dasar' },
            { text: 'Firewall & IDS/IPS', link: '/keamanan/firewall' },
            { text: 'VPN & Enkripsi', link: '/keamanan/vpn' },
            { text: 'Serangan Umum & Mitigasi', link: '/keamanan/serangan' },
          ],
        },
        {
          text: 'Bagian 7 — Lanjutan & Praktik',
          collapsed: false,
          items: [
            { text: 'Troubleshooting & Tools', link: '/lanjutan/troubleshooting' },
            { text: 'Cloud Networking', link: '/lanjutan/cloud' },
            { text: 'Network Automation', link: '/lanjutan/automation' },
            { text: 'Lab Praktik', link: '/lanjutan/lab' },
            { text: 'Glosarium', link: '/lanjutan/glosarium' },
          ],
        },
        {
          text: 'Referensi & Cheat Sheet',
          collapsed: false,
          items: [
            { text: 'Ringkasan Referensi', link: '/referensi/' },
            { text: 'Cheat Sheet Subnetting', link: '/referensi/subnetting' },
            { text: 'Daftar Port & Protokol', link: '/referensi/port-protokol' },
            { text: 'Cheat Sheet Perintah CLI', link: '/referensi/perintah-cli' },
            { text: 'Tabel Referensi Cepat', link: '/referensi/tabel-cepat' },
          ],
        },
      ],

      socialLinks: [
        { icon: 'github', link: 'https://github.com/vertexdata/netlearn' },
      ],

      search: {
        provider: 'local',
        options: {
          translations: {
            button: {
              buttonText: 'Cari materi',
              buttonAriaLabel: 'Cari materi',
            },
            modal: {
              noResultsText: 'Tidak ada hasil untuk',
              resetButtonTitle: 'Reset pencarian',
              footer: {
                selectText: 'untuk memilih',
                navigateText: 'untuk navigasi',
                closeText: 'untuk menutup',
              },
            },
          },
        },
      },

      docFooter: {
        prev: 'Sebelumnya',
        next: 'Selanjutnya',
      },

      outline: {
        label: 'Di halaman ini',
        level: [2, 3],
      },

      lastUpdatedText: 'Terakhir diperbarui',
      darkModeSwitchLabel: 'Tampilan',
      lightModeSwitchTitle: 'Beralih ke mode terang',
      darkModeSwitchTitle: 'Beralih ke mode gelap',
      sidebarMenuLabel: 'Menu',
      returnToTopLabel: 'Kembali ke atas',

      footer: {
        message: 'Dirilis di bawah Lisensi MIT.',
        copyright: 'Copyright © 2026 NetLearn · VertexData',
      },
    },
  })
)
