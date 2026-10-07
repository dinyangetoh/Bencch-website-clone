"use client";

import { useState } from "react";
import { Artwork, type AssetName } from "@/components/ui/Artwork";

const testimonials: {
  quote: string;
  name: string;
  role: string;
  logo: AssetName;
  avatar: AssetName;
  brand: string;
}[] = [
  {
    quote:
      '"It\'s intuitive, efficient, and has saved us countless hours. Our team can focus on what really matters."',
    name: "Brooklyn Lean",
    role: "Founder, Lumessa",
    logo: "lumessa",
    avatar: "brooklyn",
    brand: "Lumessa",
  },
  {
    quote:
      '"Optimize is super easy to edit. We\'ve built the website and launched it in the fastest time we ever could!"',
    name: "Martin Bekar",
    role: "Co-Founder, Digdon",
    logo: "novadex",
    avatar: "martin",
    brand: "Novadex",
  },
];

export function HomeTestimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  function change(direction: number) {
    setIndex(
      (value) =>
        (value + direction + testimonials.length) % testimonials.length,
    );
  }
  return (
    <section
      className="testimonials container"
      data-reveal="up"
      data-damping="40"
      aria-label="Customer testimonials"
      aria-roledescription="carousel"
    >
      <button
        className="carousel-arrow previous"
        onClick={() => change(-1)}
        aria-label="Previous testimonial"
      >
        <Artwork name="previous" />
      </button>
      <div
        className="testimonial-content"
        aria-live="polite"
        aria-atomic="true"
      >
        <Artwork
          name={current.logo}
          alt={current.brand}
          className="testimonial-logo"
        />
        <blockquote>{current.quote}</blockquote>
        <div className="customer">
          <Artwork name={current.avatar} alt="" />
          <div>
            <p>{current.name}</p>
            <span>{current.role}</span>
          </div>
        </div>
      </div>
      <button
        className="carousel-arrow next"
        onClick={() => change(1)}
        aria-label="Next testimonial"
      >
        <Artwork name="next" />
      </button>
    </section>
  );
}
