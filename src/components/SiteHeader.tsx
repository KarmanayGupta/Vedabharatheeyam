import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAmbientAudio } from "@/components/AmbientAudio";

const links = [
  { to: "/scholars", label: "Scholars" },
  { to: "/services", label: "Rituals" },
  { to: "/library", label: "Library" },
  { to: "/kids", label: "Kids Zone" },
];

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { playChant } = useAmbientAudio();

  return (
    <header className="sticky top-0 z-50 bg-sand/80 backdrop-blur-xl border-b border-kumkum/5">
      <div className="container h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          <div className="size-10 rounded-full bg-kumkum flex items-center justify-center shadow-kumkum">
            <div className="size-5 border-2 border-gold rotate-45" />
          </div>
          <span className="font-serif text-xl md:text-2xl font-semibold text-kumkum tracking-tight">
            Vedabharatheeyam
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-sm font-medium tracking-wide uppercase">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `transition-colors hover:text-saffron ${isActive ? "text-saffron" : "text-earth/70"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/scholars"
            onClick={() => playChant()}
            className="hidden md:inline-flex px-5 py-2.5 bg-kumkum text-sand rounded-full text-sm font-semibold hover:bg-saffron transition-all duration-300 shadow-lg shadow-kumkum/20"
          >
            Find a Scholar
          </Link>
          <button
            className="lg:hidden p-2 -mr-2 text-kumkum"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-kumkum/5 bg-sand">
          <nav className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`px-3 py-3 rounded-lg text-sm uppercase tracking-wide font-medium ${
                  pathname === l.to ? "bg-kumkum/5 text-kumkum" : "text-earth/70"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/scholars"
              onClick={() => { setOpen(false); playChant(); }}
              className="mt-2 px-3 py-3 bg-kumkum text-sand rounded-full text-center text-sm font-semibold"
            >
              Find a Scholar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
