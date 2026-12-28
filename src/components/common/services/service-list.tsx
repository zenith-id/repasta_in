"use client";

import { motion, AnimatePresence } from "framer-motion";
import { tabContentVariants } from "@/lib/motion/animations";
import { cn } from "@/lib/utils";
import { ServiceRow } from "./service-row";

interface ServiceItem {
  name: string;
  desc: string;
  price: string;
  popular: boolean;
  category?: string;
}

interface ServiceListProps {
  activeKey: string;
  services: readonly ServiceItem[];
  layout?: "grid" | "vertical";
}

function ServiceFootnote({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 px-6 py-5 bg-card/45 dark:bg-muted/20 text-left",
        className,
      )}
    >
      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/75 leading-relaxed">
        <span className="text-primary font-bold shrink-0">✓</span>
        <p>
          <span className="font-semibold">*</span> Setiap layanan{" "}
          <span className="font-bold text-foreground">repaste</span> sudah
          termasuk{" "}
          <span className="font-bold text-foreground">
            cleaning bagian kipas
          </span>
          .
        </p>
      </div>
      <div className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/75 leading-relaxed">
        <span className="text-primary font-bold shrink-0">✓</span>
        <p>
          Setiap layanan{" "}
          <span className="font-bold text-foreground">
            repaste & deep clean
          </span>{" "}
          sudah termasuk{" "}
          <span className="font-bold text-foreground">checkup device</span>{" "}
          menyeluruh.
        </p>
      </div>
    </div>
  );
}

export function ServiceList({
  activeKey,
  services,
  layout = "grid",
}: ServiceListProps) {
  const isOdd = services.length % 2 === 1;

  return (
    <AnimatePresence mode="wait">
      {layout === "vertical" ? (
        <motion.div
          key={activeKey}
          initial={tabContentVariants.initial}
          animate={tabContentVariants.animate}
          exit={tabContentVariants.exit}
          transition={tabContentVariants.transition}
          className="flex flex-col gap-3"
        >
          {services.map((svc, i) => (
            <ServiceRow
              key={svc.name}
              {...svc}
              index={i}
              layout="vertical"
            />
          ))}
          <ServiceFootnote className="mt-1 rounded-xl border border-border/60 px-5 py-4" />
        </motion.div>
      ) : (
        <motion.div
          key={activeKey}
          initial={tabContentVariants.initial}
          animate={tabContentVariants.animate}
          exit={tabContentVariants.exit}
          transition={tabContentVariants.transition}
          className="rounded-2xl border border-border bg-white dark:bg-card overflow-hidden shadow-sm"
        >
          <div className="flex items-center justify-between px-6 py-3.5 border-b border-border bg-card dark:bg-muted/40">
            <span className="text-xs font-bold text-foreground/70 uppercase tracking-widest font-poppins">
              Layanan
            </span>
            <span className="text-xs font-bold text-foreground/70 uppercase tracking-widest font-poppins">
              Harga
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {services.map((svc, i) => {
              const isLastOdd = isOdd && i === services.length - 1;
              return (
                <div
                  key={svc.name}
                  className={cn(
                    "border-b border-border/60",
                    isLastOdd
                      ? "lg:col-span-2 lg:flex lg:justify-center"
                      : "lg:odd:border-r",
                  )}
                >
                  <div className={isLastOdd ? "w-full lg:w-1/2" : "w-full"}>
                    <ServiceRow {...svc} index={i} layout="grid" />
                  </div>
                </div>
              );
            })}
          </div>

          <ServiceFootnote className="border-t border-border/60" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
