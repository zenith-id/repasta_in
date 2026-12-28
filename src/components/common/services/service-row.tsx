"use client";

import { Laptop, MessageCircle, Monitor } from "lucide-react";
import { motion } from "framer-motion";
import { serviceRowVariants } from "@/lib/motion/animations";
import { splitPrice } from "@/lib/format-price";
import { WHATSAPP_LINK } from "@/constants/sections/services";
import { trackWhatsAppClick } from "@/lib/analytics";

interface ServiceRowProps {
  name: string;
  desc: string;
  price: string;
  popular: boolean;
  category?: string;
  index: number;
  layout?: "grid" | "vertical";
}

export function ServiceRow({
  name,
  desc,
  price,
  popular,
  category,
  index,
  layout = "grid",
}: ServiceRowProps) {
  const { label, amount } = splitPrice(price);
  const isContactPrice = amount === "Hubungi Kami";

  if (layout === "vertical") {
    return (
      <motion.div
        custom={index}
        variants={serviceRowVariants}
        initial="hidden"
        animate="visible"
        className="group rounded-2xl border border-border bg-white p-5 transition-colors hover:border-primary/30 dark:bg-card sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-poppins text-base font-bold text-foreground sm:text-lg">
                {name}
              </p>
              {popular && (
                <span className="shrink-0 inline-flex items-center rounded bg-primary px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-primary-foreground">
                  POPULER
                </span>
              )}
            </div>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {desc}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end sm:text-right">
            {label && (
              <span className="text-xs text-muted-foreground">{label}</span>
            )}
            <span
              className={`font-poppins font-bold leading-tight whitespace-nowrap ${
                label ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
              } ${isContactPrice ? "text-foreground/80" : "text-primary"}`}
            >
              {amount}
            </span>
            <a
              href={WHATSAPP_LINK(`Halo Repastain, mau tanya layanan ${name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ location: "services" })}
              aria-label={`Pilih layanan ${name}`}
              className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] duration-150 hover:border-primary/40 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Pilih Layanan
              <MessageCircle size={15} className="shrink-0" />
            </a>
          </div>
        </div>
      </motion.div>
    );
  }

  const CategoryIcon =
    category === "Laptop" ? Laptop : category === "PC Desktop" ? Monitor : null;

  return (
    <motion.div
      custom={index}
      variants={serviceRowVariants}
      initial="hidden"
      animate="visible"
      className="group flex flex-col gap-2 py-5 px-6 transition-colors hover:bg-primary/2"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <p className="break-words font-poppins text-sm font-bold text-foreground sm:text-base">
            {name}
          </p>
          {popular && (
            <span className="shrink-0 inline-flex items-center rounded bg-primary px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-primary-foreground">
              POPULER
            </span>
          )}
        </div>
        {category && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 font-poppins text-[10px] font-bold uppercase tracking-wider text-primary">
            {CategoryIcon && (
              <CategoryIcon size={12} className="shrink-0" />
            )}
            {category}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <p className="min-w-0 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {desc}
        </p>
        <div className="shrink-0 text-left sm:text-right">
          {label && (
            <span className="block text-[10px] leading-tight text-muted-foreground">
              {label}
            </span>
          )}
          <span
            className={`font-poppins font-bold whitespace-nowrap text-sm sm:text-base ${
              isContactPrice ? "text-foreground/80" : "text-primary"
            }`}
          >
            {amount}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
