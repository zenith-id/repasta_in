import { TestimonialData } from "./testimonials-data-const";
export interface Testimonial {
  text?: string;
  image: string;
  name: string;
  stars: number;
}

export const testimonials = TestimonialData;

const perColumn = Math.ceil(testimonials.length / 3);
export const col1 = testimonials.slice(0, perColumn);
export const col2 = testimonials.slice(perColumn, perColumn * 2);
export const col3 = testimonials.slice(perColumn * 2);

export const header = {
  title: "Kata Pelanggan Kami",
  subtitle:
    "70+ ulasan bintang 5 dari pelanggan di Google Maps, dikerjakan transparan di depan Anda.",
} as const;

export const googleReviewCard = {
  badge: "Ulasan Terverifikasi Google",
  rating: "5,0",
  ratingText: "Berdasarkan 70+ ulasan di Google Maps",
  copywriting: {
    prefix: "",
    highlight1: "70+ pelanggan",
    middle:
      " telah membagikan pengalaman nyata mereka bersama kami. Baca ulasan selengkapnya atau bagikan cerita Anda langsung di ",
    highlight2: "Google Maps",
  },
  writeReviewUrl: "https://maps.app.goo.gl/6wkYfFzpS8EjyJ4p8",
  viewReviewsUrl: "https://maps.app.goo.gl/6wkYfFzpS8EjyJ4p8",
} as const;
