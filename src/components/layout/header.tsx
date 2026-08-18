import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { business } from "@/lib/business";
import { GoldLink } from "@/components/ui/gold-button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Hair Extensions", to: "/hair-extensions" },
  { label: "Makeup", to: "/makeup" },
  { label: "Hair Colour", to: "/hair-colour" },
  { label: "Contact", to: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="group flex flex-col leading-none" aria-label="Alisha Empire Salon home">
          <span className="font-[family-name:var(--font-display)] text-xl tracking-wide text-gold-light sm:text-2xl">
            Alisha Empire
          </span>
          <span className="mt-1 text-[0.6rem] tracking-[0.35em] text-muted-foreground uppercase">
            Salon
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to as never}
              className="relative text-sm text-foreground/80 transition-colors hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="size-3.5 text-gold" aria-hidden="true" />
            {business.hours.time}
          </span>
          <GoldLink to="/book-appointment" className="px-6 py-2.5">
            Book Appointment
          </GoldLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full border border-border p-2.5 text-gold-light lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu className="size-5" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-[82%] max-w-sm flex-col border-l border-border bg-surface px-6 py-6"
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between">
                <span className="label-caps">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-border p-2 text-gold-light"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <div className="mt-8 flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to as never}
                    onClick={() => setOpen(false)}
                    className="border-b border-border/60 py-4 font-[family-name:var(--font-display)] text-2xl text-foreground transition-colors hover:text-gold"
                    activeProps={{ className: "text-gold" }}
                    activeOptions={{ exact: item.to === "/" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <GoldLink to="/book-appointment" className="w-full">
                  Book Appointment
                </GoldLink>
                <a
                  href={`tel:${business.phoneTel}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-border py-3 text-sm text-gold-light"
                >
                  <Phone className="size-4" /> {business.phone}
                </a>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  {business.hours.label} · {business.hours.time}
                </p>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
