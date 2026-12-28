"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonialCardHover } from "@/lib/motion/animations";
import type { Testimonial } from "@/constants/sections/testimonials";

interface TestimonialCardProps {
  testimonial: Testimonial;
  isDuplicate?: boolean;
}

export function TestimonialCard({
  testimonial,
  isDuplicate = false,
}: TestimonialCardProps) {
  return (
    <motion.li
      aria-hidden={isDuplicate ? "true" : "false"}
      tabIndex={isDuplicate ? -1 : 0}
      {...testimonialCardHover}
      className="p-7 rounded-2xl border border-border bg-background shadow-md shadow-foreground/5 max-w-xs w-full cursor-default select-none group"
    >
      <div className="flex items-center gap-0.5">
        <span className="sr-only">{testimonial.stars} dari 5 bintang</span>
        {[...Array(testimonial.stars)].map((_, i) => (
          <Star
            key={i}
            size={15}
            aria-hidden="true"
            className="fill-[#FBBF24] text-[#FBBF24] shrink-0"
          />
        ))}
      </div>
      {testimonial.text && (
        <blockquote className="m-0 p-0 mt-3">
          <p className="text-foreground/70 leading-relaxed text-sm m-0 whitespace-pre-line">
            &ldquo;{testimonial.text}&rdquo;
          </p>
        </blockquote>
      )}
      <footer className="flex items-center gap-3 mt-5">
        <Image
          width={40}
          height={40}
          src={testimonial.image}
          alt={`Avatar ${testimonial.name}`}
          className="h-10 w-10 rounded-full object-cover ring-2 ring-border group-hover:ring-primary/40 transition-all duration-300"
          loading="lazy"
          decoding="async"
          sizes="40px"
        />
        <cite className="font-semibold not-italic tracking-tight leading-5 text-foreground text-sm font-poppins">
          {testimonial.name}
        </cite>
      </footer>
    </motion.li>
  );
}
