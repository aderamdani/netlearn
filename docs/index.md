---
layout: home

hero:
  name: NetLearn
  text: Jaringan Komputer, dari Nol sampai Mahir
  tagline: Wiki belajar jaringan berbahasa Indonesia. Konsep dasar, fiber optic, VSAT, routing, sampai keamanan — lengkap dengan diagram, studi kasus, dan quiz interaktif.
  image:
    src: /logo.svg
    alt: NetLearn
  actions:
    - theme: brand
      text: Mulai dari Awal
      link: /fondasi/pengantar
    - theme: alt
      text: Buka Glosarium
      link: /lanjutan/glosarium

features:
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 12 4l9 5-9 5-9-5Z"/><path d="m3 14 9 5 9-5"/></svg>'
    title: Fondasi
    details: Konsep dasar, jenis jaringan, topologi, dan perangkat. Mulai tanpa asumsi pengetahuan apa pun.
    link: /fondasi/pengantar
    linkText: Mulai belajar
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>'
    title: Model & Layer
    details: Bedah 7 layer OSI dan model TCP/IP, enkapsulasi, sampai perjalanan paket nyata.
    link: /model-layer/osi
    linkText: Pelajari OSI
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/></svg>'
    title: Media Transmisi
    details: Kabel tembaga, Fiber Optic, Wireless, hingga VSAT & komunikasi satelit.
    link: /media-transmisi/pengantar
    linkText: Lihat media
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'
    title: IP & Routing
    details: IPv4, IPv6, CIDR, NAT, routing statis & dinamis. Plus kalkulator subnet interaktif.
    link: /ip-routing/ipv4
    linkText: Hitung subnet
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M21 3l-7 7"/><path d="M3 3l7 7"/><path d="M16 21h5v-5"/><path d="M8 21H3v-5"/><path d="M21 21l-7-7"/><path d="M3 21l7-7"/></svg>'
    title: Data Link & Switching
    details: Ethernet, MAC address, switching, VLAN, dan Spanning Tree Protocol.
    link: /data-link/ethernet
    linkText: Masuk Layer 2
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h13"/><path d="m12 5 7 7-7 7"/><path d="M21 4v16"/></svg>'
    title: Transport & Aplikasi
    details: TCP vs UDP, port & socket, DNS, DHCP, sampai HTTP, HTTPS, dan TLS.
    link: /transport-aplikasi/tcp-udp
    linkText: Pelajari transport
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>'
    title: Keamanan Jaringan
    details: CIA Triad, firewall, IDS/IPS, VPN, enkripsi, serangan umum & mitigasinya.
    link: /keamanan/dasar
    linkText: Amankan jaringan
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.5"/><path d="M14 2v7.5"/><path d="M8.5 2h7"/><path d="M14 9.5a5 5 0 1 1-4 0"/></svg>'
    title: Lanjutan & Praktik
    details: Troubleshooting, cloud networking, automation, dan lab di simulator.
    link: /lanjutan/troubleshooting
    linkText: Praktik langsung
  - icon:
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>'
    title: Referensi & Cheat Sheet
    details: Tabel CIDR, daftar port, perintah CLI Cisco, dan ringkasan referensi cepat.
    link: /referensi/
    linkText: Buka referensi
---
