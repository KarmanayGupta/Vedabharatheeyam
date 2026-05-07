import { Link, useParams, Navigate } from "react-router-dom";
import { findScholar } from "@/data/scholars";
import { services as allServices, findService } from "@/data/services";
import { ArrowRight, BadgeCheck, MapPin, Star, Languages, GraduationCap } from "lucide-react";

const ScholarProfile = () => {
  const { id } = useParams();
  const scholar = id ? findScholar(id) : undefined;
  if (!scholar) return <Navigate to="/scholars" replace />;

  const offerings = allServices.filter((sv) =>
    scholar.services.some((sc) => sc.toLowerCase().includes(sv.name.split(" ")[0].toLowerCase()))
  );

  return (
    <div className="container py-12 lg:py-20">
      <Link to="/scholars" className="text-sm text-earth/60 hover:text-saffron mb-8 inline-block">
        ← All scholars
      </Link>

      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-muted shadow-soft sticky top-28">
            <img src={scholar.image} alt={scholar.name} width={640} height={800} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7">
          {scholar.verified && (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron/10 text-saffron text-xs font-bold uppercase tracking-widest mb-5">
              <BadgeCheck className="size-4" /> Verified Acharya
            </span>
          )}
          <h1 className="font-serif text-5xl lg:text-6xl text-kumkum leading-[1.05] mb-3">{scholar.name}</h1>
          <p className="font-serif italic text-xl text-saffron mb-8">{scholar.title}</p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <Stat icon={<Star className="size-4 fill-gold text-gold" />} label="Rating" value={`${scholar.rating} (${scholar.reviews} reviews)`} />
            <Stat icon={<GraduationCap className="size-4 text-saffron" />} label="Experience" value={`${scholar.experience} years`} />
            <Stat icon={<MapPin className="size-4 text-saffron" />} label="Location" value={scholar.location} />
            <Stat icon={<Languages className="size-4 text-saffron" />} label="Languages" value={scholar.languages.join(", ")} />
          </div>

          <section className="mb-10">
            <h2 className="font-serif text-2xl text-kumkum mb-3">About</h2>
            <p className="text-earth/70 leading-relaxed">{scholar.bio}</p>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl text-kumkum mb-4">Services Offered</h2>
            <div className="flex flex-wrap gap-2">
              {scholar.services.map((s) => (
                <span key={s} className="px-4 py-2 bg-secondary rounded-full text-sm text-earth/80">{s}</span>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl text-kumkum mb-4">Book a Ritual</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {(offerings.length ? offerings : allServices.slice(0, 4)).map((sv) => (
                <Link
                  key={sv.id}
                  to={`/book?scholar=${scholar.id}&service=${sv.id}`}
                  className="bg-card border border-border/60 hover:border-saffron rounded-2xl p-5 flex items-center justify-between group transition-all"
                >
                  <div>
                    <p className="font-serif text-lg text-kumkum">{sv.name}</p>
                    <p className="text-xs text-earth/50">{sv.duration} · from ₹{sv.startingPrice.toLocaleString("en-IN")}</p>
                  </div>
                  <ArrowRight className="size-4 text-earth/30 group-hover:text-saffron group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </section>

          <Link
            to={`/book?scholar=${scholar.id}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-kumkum text-sand rounded-2xl font-bold shadow-kumkum hover:bg-saffron transition-colors"
          >
            Book this Scholar <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="bg-secondary/50 rounded-xl p-4">
    <p className="text-[10px] uppercase tracking-widest text-earth/50 mb-1 flex items-center gap-1.5">{icon} {label}</p>
    <p className="text-sm font-medium text-earth">{value}</p>
  </div>
);

export default ScholarProfile;
