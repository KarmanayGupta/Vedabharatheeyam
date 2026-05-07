import { Link, Navigate, useParams } from "react-router-dom";
import { findService } from "@/data/services";
import { scholars } from "@/data/scholars";
import { ScholarCard } from "@/components/ScholarCard";
import { ArrowRight, Clock, Tag } from "lucide-react";

const ServiceDetail = () => {
  const { id } = useParams();
  const service = id ? findService(id) : undefined;
  if (!service) return <Navigate to="/services" replace />;

  return (
    <div className="container py-12 lg:py-20">
      <Link to="/services" className="text-sm text-earth/60 hover:text-saffron mb-8 inline-block">
        ← All rituals
      </Link>

      <div className="grid lg:grid-cols-3 gap-12 mb-20">
        <div className="lg:col-span-2">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">{service.category}</p>
          <h1 className="font-serif text-5xl lg:text-6xl text-kumkum leading-[1.05] mb-3">{service.name}</h1>
          <p className="font-serif italic text-2xl text-earth/40 mb-8">{service.sanskritName}</p>
          <p className="text-lg text-earth/70 leading-relaxed mb-10">{service.description}</p>

          <div className="grid sm:grid-cols-3 gap-4">
            <Info icon={<Clock className="size-4" />} label="Duration" value={service.duration} />
            <Info icon={<Tag className="size-4" />} label="Starting Price" value={`₹${service.startingPrice.toLocaleString("en-IN")}`} />
            <Info icon={<Tag className="size-4" />} label="Mode" value="Online or In-person" />
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 self-start bg-gradient-kumkum text-sand rounded-3xl p-8 shadow-kumkum">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold mb-3">Book this Ritual</p>
          <p className="font-serif text-3xl italic mb-6 leading-tight">Begin with a trusted Acharya.</p>
          <p className="text-sand/70 text-sm mb-8 leading-relaxed">
            Choose a verified scholar, select a date, and we'll guide you through preparation.
          </p>
          <Link
            to={`/book?service=${service.id}`}
            className="inline-flex w-full justify-center items-center gap-2 px-6 py-4 bg-saffron text-accent-foreground rounded-2xl font-bold hover:scale-[1.02] transition-transform"
          >
            Book Now <ArrowRight className="size-4" />
          </Link>
        </aside>
      </div>

      <section>
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-serif text-3xl text-kumkum italic">Recommended Scholars</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholars.map((s) => <ScholarCard key={s.id} scholar={s} />)}
        </div>
      </section>
    </div>
  );
};

const Info = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="bg-secondary/50 rounded-xl p-5">
    <p className="text-[10px] uppercase tracking-widest text-earth/50 mb-2 flex items-center gap-1.5">{icon} {label}</p>
    <p className="font-semibold text-kumkum">{value}</p>
  </div>
);

export default ServiceDetail;
