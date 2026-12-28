import { Shield, Wrench, Clock, Check } from "lucide-react";

export const LAYANAN_CONTENT = {
  laptopServices: [
    {
      name: "Repaste Premium",
      price: "Rp 120.000",
      badge: null,
      material: "CryoFuze 5 / Arctic MX-6",
      desc: "Pakai CryoFuze 5 / Arctic MX-6, pasta cair yang bikin suhu lebih adem.",
      includes: [
        "Buka & bersihin heatsink",
        "Pasang pasta baru",
        "Cek suhu setelah pasang",
        "Garansi 7 hari",
      ],
    },
    {
      name: "Deepclean Premium",
      price: "Rp 200.000",
      badge: "Paling Populer",
      material: "CryoFuze 5 / Arctic MX-6",
      desc: "Repaste pakai CryoFuze 5 / Arctic MX-6, plus bersih body: keyboard, layar, dan palmrest.",
      includes: [
        "Bersihin fan, heatsink, dan body dalam",
        "Repaste CryoFuze 5 / Arctic MX-6",
        "Bersih keyboard, layar, palmrest",
        "Cek suhu & benchmark",
        "Garansi 7 hari",
      ],
    },
    {
      name: "Deepclean Phase Change",
      price: "Rp 220.000",
      badge: null,
      material: "PTM 7950 / Heilos v2 by THERMALRIGHT + Full Cleaning Kit",
      desc: "Repaste phase change (PTM 7950 / Heilos v2 by THERMALRIGHT), plus keyboard, layar, dan palmrest dibersihin juga.",
      includes: [
        "Bersihin fan, heatsink, dan body dalam",
        "Repaste PTM 7950 / Heilos v2",
        "Bersih keyboard, layar, palmrest",
        "Cek suhu & benchmark",
        "Garansi 7 hari",
      ],
    },
    {
      name: "Deepclean Liquid Metal",
      price: "Rp 350.000",
      badge: null,
      material: "Liquid Metal + Full Cleaning Kit",
      desc: "Repastain menggunakan bahan Liquid metal beserta cleaning bagian body laptop yang mencakup keyboard, layar dan palmrest.",
      includes: [
        "Deep clean seluruh body & internal",
        "Repaste liquid metal presisi",
        "Bersih keyboard, layar, palmrest",
        "Benchmark & cek menyeluruh",
        "Garansi 7 hari",
      ],
    },
    {
      name: "Cleaning Keyboard ext",
      price: "Mulai dari Rp 100.000*",
      badge: null,
      material: "—",
      desc: "Keycaps dicuci, plate dibersihin, kerak yang nempel dibersihin tuntas.",
      includes: [
        "Bongkar keycaps",
        "Cuci & keringkan",
        "Bersihin plate & PCB",
        "Pasang lagi rapi",
      ],
    },
  ],
  pcServices: [
    {
      name: "PC Repaste",
      price: "Rp 220.000",
      badge: null,
      material: "Arctic MX-6 / Phase Change",
      desc: "Ganti pasta termal PC desktop, semua brand dan socket. Suhu lebih terkendali, sistem lebih stabil.",
      includes: [
        "Buka & bersihin heatsink CPU",
        "Pasang pasta baru",
        "Cek suhu idle & load",
        "Garansi 7 hari",
      ],
    },
    {
      name: "Instal Ulang OS",
      price: "Rp 75.000",
      badge: null,
      material: "—",
      desc: "Instal ulang Windows 10/11 atau Linux, bersih + driver dasar, langsung dipakai.",
      includes: [
        "Format & instalasi OS bersih",
        "Instal driver dasar",
        "Aktivasi (kalau Anda punya lisensi)",
        "Cek fungsi sistem",
      ],
    },
    {
      name: "Jasa Rakit PC",
      price: "Rp 150.000",
      badge: null,
      material: "—",
      desc: "Rakit PC dari komponen yang Anda sediakan. Dikerjain rapi, cable management juga diberesin.",
      includes: [
        "Pasang semua komponen",
        "Kabel diberesin rapi",
        "BIOS setup & POST test",
        "Instal OS (opsional, +75K)",
      ],
    },
  ],
  guarantees: [
    { icon: Shield, text: "Garansi 7 hari untuk semua layanan" },
    { icon: Wrench, text: "Dikerjain di depan Anda, kelihatan langsung" },
    { icon: Clock, text: "Biasanya beres dalam 1–2 jam" },
    { icon: Check, text: "Diagnosa gratis, baru putuskan mau servis atau nggak" },
  ],
  notes: [
    "Belum termasuk spare part kalau memang perlu. Estimasi harganya dikasih tahu sebelum kami mulai.",
    "Diagnosa gratis, semua jenis kerusakan. Nggak wajib lanjut servis.",
    "Bisa home visit di area Bandung. Jadwalkan via WhatsApp.",
    "Bayar setelah pekerjaan beres dan Anda puas.",
  ],
  addons: [
    {
      name: "Repaste VRAM/VRM",
      price: "Rp 50.000",
      desc: "Thermal putty buat VRAM & VRM. Bisa ditambahin ke layanan repaste mana pun.",
    },
  ],
} as const;
