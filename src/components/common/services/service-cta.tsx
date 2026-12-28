"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Stethoscope, Wrench } from "lucide-react";
import { fadeIn } from "@/lib/motion/animations";
import { supportCta, WHATSAPP_LINK } from "@/constants/sections/services";
import { trackWhatsAppClick } from "@/lib/analytics";

export function ServiceCTA() {
  return (
    <motion.div
      className="mt-10"
      variants={fadeIn(0.3)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h3 className="font-poppins text-base font-semibold text-foreground sm:text-lg">
        {supportCta.heading}
      </h3>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="flex flex-col rounded-2xl border border-border bg-white p-5 dark:bg-card sm:p-6">
          <div className="flex items-center gap-2.5">
            <Wrench
              size={18}
              strokeWidth={2}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {supportCta.special.label}
            </span>
          </div>
          <h4 className="mt-3 font-poppins text-xl font-bold leading-tight text-foreground">
            {supportCta.special.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {supportCta.special.desc}
          </p>
          <div className="mt-auto pt-5">
            <a
              href={WHATSAPP_LINK(supportCta.special.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ location: "services" })}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-semibold text-foreground transition-[color,background-color,border-color,transform] duration-150 hover:border-primary/40 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
            >
              <Phone size={16} className="shrink-0" aria-hidden="true" />
              {supportCta.special.ctaText}
            </a>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-border bg-white p-5 dark:bg-card sm:p-6">
          <div className="flex items-center gap-2.5">
            <Stethoscope
              size={18}
              strokeWidth={2}
              className="shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {supportCta.diagnosis.label}
            </span>
          </div>
          <h4 className="mt-3 font-poppins text-xl font-bold leading-tight text-foreground">
            {supportCta.diagnosis.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {supportCta.diagnosis.desc}
          </p>
          <div className="mt-auto pt-5">
            <a
              href={WHATSAPP_LINK(supportCta.diagnosis.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ location: "services" })}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[color,background-color,transform] duration-150 hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
            >
              <MessageCircle size={16} className="shrink-0" aria-hidden="true" />
              {supportCta.diagnosis.ctaText}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
