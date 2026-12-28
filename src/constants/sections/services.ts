import { Laptop, LayoutGrid, Monitor } from "lucide-react";
import { WHATSAPP_LINK } from "@/constants/contact";
export { WHATSAPP_LINK };

export const laptopServices = [
  {
    name: "Repaste Premium",
    desc: "Pasta termal harian yang adem dan awet. Pakai CryoFuze 5 / Arctic MX-6, aman buat pemakaian normal — suhu turun, kipas nggak berisik terus.",
    price: "Rp 120.000",
    popular: false,
  },
  {
    name: "Deepclean Premium",
    desc: "Paket paling lengkap buat pemakaian harian: repaste CryoFuze 5 / Arctic MX-6 + seluruh body dibersihin (keyboard, layar, palmrest). Adem dan bersih dalam satu servis.",
    price: "Rp 200.000",
    popular: true,
  },
  {
    name: "Deepclean Phase Change",
    desc: "Sama seperti Premium, tapi pasta diganti phase change PTM 7950 yang lebih awet. Cocok buat yang nggak mau repot ganti pasta tiap tahun.",
    price: "Rp 220.000",
    popular: false,
  },
  {
    name: "Deepclean Liquid Metal",
    desc: "Paket teratas: repaste liquid metal + deep clean seluruh body. Buat yang mau suhu paling dingin dan laptop tampak seperti baru lagi.",
    price: "Rp 350.000",
    popular: false,
  },
  {
    name: "Cleaning Keyboard ext",
    desc: "Keyboard mechanical dicuci bersih: keycaps dilepas, kerak dan debu dibersihin, lalu dipasang lagi rapi. Tombol jadi lebih enak ditekan.",
    price: "Mulai dari Rp 100.000*",
    popular: false,
  },
] as const;

export const specialRequestServices = [
  {
    name: "Special Request",
    desc: "Punya kebutuhan khusus atau modifikasi tertentu? Cerita aja, nanti kami sesuaikan penanganannya.",
    price: "Hubungi Kami",
    popular: false,
  },
] as const;

export const pcServices = [
  {
    name: "PC Repaste",
    desc: "Ganti pasta termal processor PC desktop. Mengatasi PC yang gampang panas dan bikin performa lebih stabil, semua brand dan socket.",
    price: "Rp 220.000",
    popular: false,
  },
  {
    name: "GPU Repaste",
    desc: "Pasta termal kartu grafis diganti + GPU dibersihin. Suhu VGA lebih adem saat gaming atau render, performa nggak gampang drop.",
    price: "Mulai dari Rp 150.000",
    popular: false,
  },
  {
    name: "Instal Ulang OS",
    desc: "Windows 10/11 atau Linux dipasang ulang dari kosong, bersih + driver dasar. PC langsung bisa dipakai tanpa sampel aplikasi lama.",
    price: "Rp 75.000",
    popular: false,
  },
  {
    name: "Instal Ulang OS + License Key",
    desc: "Sama seperti instal ulang biasa, tapi sekalian aktivasi license key. Sistem legal dan siap pakai tanpa urusan aktivasi lagi.",
    price: "Rp 120.000",
    popular: false,
  },
  {
    name: "Jasa Rakit PC",
    desc: "Rakit PC dari komponen yang Anda sediakan. Teknisi pasang rapi, kabel rapi, dan langsung dites biar nyala normal.",
    price: "Rp 150.000",
    popular: false,
  },
] as const;

export const servicesHeader = {
  tag: "Layanan & Harga",
  title: "Harga Transparan, Tanpa Biaya Tersembunyi",
  subtitle:
    "Diagnosa gratis, harga jelas di awal, garansi 7 hari.",
} as const;

export const supportCta = {
  heading: "Butuh bantuan lain?",
  special: {
    label: "Kebutuhan khusus",
    title: "Special Request",
    desc: "Punya kebutuhan khusus atau modifikasi tertentu? Cerita aja, nanti kami sesuaikan penanganannya.",
    ctaText: "Hubungi Kami",
    message: "Halo Repastain! Saya punya kebutuhan servis khusus.",
  },
  diagnosis: {
    label: "Diagnosa gratis",
    title: "Belum Yakin Butuh Layanan Apa?",
    desc: "Bingung masalah laptop Anda? Diagnosa gratis, tim teknisi kami bantu cari tahu penyebabnya.",
    ctaText: "Konsultasi Gratis",
    message: "Halo Repastain! Saya ingin konsultasi gratis.",
  },
} as const;

export const laptopAddons = [
  {
    name: "Repaste VRAM/VRM",
    desc: "Thermal putty performa terbaik untuk bagian VRAM & VRM.",
    price: "Rp 50.000",
  },
] as const;

export const allServices = [
  ...laptopServices.map((s) => ({ ...s, category: "Laptop" })),
  ...pcServices.map((s) => ({ ...s, category: "PC Desktop" })),
] as const;

export const tabsData = [
  { id: "all" as const, label: "Semua", icon: LayoutGrid },
  { id: "laptop" as const, label: "Laptop", icon: Laptop },
  { id: "pc" as const, label: "PC Desktop", icon: Monitor },
] as const;
