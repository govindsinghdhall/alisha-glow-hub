import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import { business } from "@/lib/business";
import { GoldLink } from "@/components/ui/gold-button";
import heroImage from "/images/hero.jpg?url";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      <img
        src={heroImage}
        alt="Model with glossy, professionally styled hair at Alisha Empire Salon"
        width={1600}
        height={1200}
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,8,8,0.96)_0%,rgba(8,8,8,0.85)_45%,rgba(8,8,8,0.35)_100%)]"
        aria-hidden="true"
      />
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/4 -z-10 size-96 rounded-full bg-gold/12 blur-[120px]"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-24 lg:px-8">
        <motion.div
          className="max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label-caps">Beauty • Hair • Makeup • Extensions</span>
          <h1 className="mt-6 text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            Modern Hair.
            <br />
            <span className="text-gradient-gold">Timeless Beauty.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Discover premium hair, makeup, beauty and extension services crafted to help you look
            and feel your best.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <GoldLink to="/book-appointment">
              Book an Appointment <ArrowRight className="size-4" aria-hidden="true" />
            </GoldLink>
            <GoldLink to="/services" variant="outline">
              Explore Services
            </GoldLink>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground">
            <Clock className="size-3.5 text-gold" aria-hidden="true" />
            {business.hours.short}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
