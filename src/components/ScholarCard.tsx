import { Link } from "react-router-dom";
import { Star, MapPin, BadgeCheck } from "lucide-react";
import type { Scholar } from "@/data/scholars";

export const ScholarCard = ({ scholar }: { scholar: Scholar }) => (
  <Link
    to={`/scholars/${scholar.id}`}
    className="group bg-card rounded-3xl overflow-hidden border border-border/60 hover:border-saffron/40 hover:shadow-saffron transition-all duration-500 ease-sacred flex flex-col"
  >
    <div className="aspect-[4/5] overflow-hidden bg-muted relative">
      <img
        src={scholar.image}
        alt={scholar.name}
        loading="lazy"
        width={640}
        height={800}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-sacred"
      />
      {scholar.verified && (
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-sand/95 backdrop-blur px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-kumkum">
          <BadgeCheck className="size-3.5 text-saffron" /> Verified
        </span>
      )}
      <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-earth/85 backdrop-blur text-sand px-3 py-1 rounded-full text-xs font-semibold">
        <Star className="size-3.5 fill-gold text-gold" /> {scholar.rating}
        <span className="opacity-60">({scholar.reviews})</span>
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-saffron mb-2">{scholar.tradition}</p>
      <h3 className="font-serif text-2xl text-kumkum leading-tight mb-1">{scholar.name}</h3>
      <p className="text-sm text-earth/60 mb-4">{scholar.title}</p>
      <div className="flex items-center gap-2 text-xs text-earth/60 mb-4">
        <MapPin className="size-3.5" /> {scholar.location} · {scholar.experience} yrs
      </div>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {scholar.services.slice(0, 3).map((s) => (
          <span key={s} className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-earth/70">
            {s}
          </span>
        ))}
      </div>
    </div>
  </Link>
);
