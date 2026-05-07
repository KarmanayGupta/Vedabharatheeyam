import { Link, useSearchParams } from "react-router-dom";
import { findScholar } from "@/data/scholars";
import { findService } from "@/data/services";
import { Check } from "lucide-react";

const BookingConfirmed = () => {
  const [params] = useSearchParams();
  const ref = params.get("ref");
  const scholar = findScholar(params.get("scholar") || "");
  const service = findService(params.get("service") || "");
  const date = params.get("date");
  const slot = params.get("slot");

  return (
    <div className="container py-20 max-w-2xl text-center">
      <div className="size-20 rounded-full bg-saffron/15 mx-auto flex items-center justify-center mb-8 animate-soft-pulse">
        <Check className="size-9 text-saffron" />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">Booking Confirmed</p>
      <h1 className="font-serif text-5xl text-kumkum italic mb-4">Sankalpa accepted.</h1>
      <p className="text-earth/70 leading-relaxed mb-10">
        Your booking reference is <span className="font-mono font-bold text-kumkum">{ref}</span>.
        We've sent the preparation checklist to your phone. The Acharya will reach out 24 hours before the ritual.
      </p>

      <div className="bg-card border border-border/60 rounded-3xl p-8 text-left mb-10 shadow-soft">
        {scholar && (
          <div className="flex items-center gap-4 pb-6 border-b border-border/60 mb-6">
            <img src={scholar.image} alt={scholar.name} className="size-16 rounded-full object-cover" />
            <div>
              <p className="font-serif text-xl text-kumkum">{scholar.name}</p>
              <p className="text-sm text-earth/60">{scholar.title}</p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-y-5 text-sm">
          <Item label="Ritual" value={service?.name || "—"} />
          <Item label="Sanskrit" value={service?.sanskritName || "—"} italic />
          <Item label="Date" value={date ? new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : "—"} />
          <Item label="Time" value={slot || "—"} />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/" className="px-6 py-3 border-2 border-border rounded-2xl font-semibold text-earth/70 hover:border-saffron">Back home</Link>
        <Link to="/library" className="px-6 py-3 bg-kumkum text-sand rounded-2xl font-bold hover:bg-saffron">Read while you wait</Link>
      </div>
    </div>
  );
};

const Item = ({ label, value, italic }: { label: string; value: string; italic?: boolean }) => (
  <div>
    <p className="text-[10px] uppercase tracking-widest text-earth/50 mb-1">{label}</p>
    <p className={`text-kumkum font-medium ${italic ? "font-serif italic" : ""}`}>{value}</p>
  </div>
);

export default BookingConfirmed;
