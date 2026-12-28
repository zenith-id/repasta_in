import {
  ClipboardCheck,
  Wrench,
  ScanLine,
  BadgeCheck,
} from "lucide-react";

export const sopSteps = [
  {
    num: "01",
    icon: ClipboardCheck,
    title: "Cek Kondisi Device (Before)",
    desc: "Sebelum dibongkar, teknisi mencatat kondisi awal: suhu CPU/GPU saat idle & load, performa, dan fungsi dasar. Data ini jadi patokan perbandingan.",
    badge: "Data awal tercatat",
  },
  {
    num: "02",
    icon: Wrench,
    title: "Pengerjaan",
    desc: "Repaste atau deep clean dikerjakan sesuai paket, langsung di depan Anda. Material yang dipakai dan langkahnya dijelasin sambil dikerjakan.",
    badge: "Transparan",
  },
  {
    num: "03",
    icon: ScanLine,
    title: "Cek Ulang & Perbandingan (After)",
    desc: "Setelah selesai, device dicek ulang dengan pengukuran yang sama. Hasil before-after ditunjukkan langsung ke Anda, jadi perubahannya kelihatan jelas.",
    badge: "Before & After",
  },
  {
    num: "04",
    icon: BadgeCheck,
    title: "QC Sebelum Serah Terima",
    desc: "Sebelum diserahkan, laptop melewati QC: fungsi dasar, kelengkapan part, dan kebersihan dicek ulang biar tidak ada yang terlewat. Garansi 7 hari.",
    badge: "Lolos QC",
  },
] as const;

export const sopHeader = {
  tag: "SOP Pengerjaan",
  desc: "Standar kerja yang sama untuk setiap device: diukur sebelum, dikerjakan transparan, diukur sesudah, dan lolos QC sebelum diserahkan.",
} as const;
