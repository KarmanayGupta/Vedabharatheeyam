import { Link } from "react-router-dom";
import { services } from "@/data/services";
import { ArrowRight } from "lucide-react";

const Services = () => {
  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <div className="container py-12 lg:py-20">
      <header className="max-w-3xl mb-14">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">Sacred Services</p>
        <h1 className="font-serif text-5xl lg:text-6xl text-kumkum italic leading-[1.05] mb-5">
          Ceremonies for every threshold.
        </h1>
        <p className="text-earth/70 text-lg leading-relaxed">
          From a baby's first taste of rice to the consecration of a temple — every Vedic
          ceremony, conducted authentically by trained scholars.
        </p>
      </header>

      {categories.map((cat) => (
        <section key={cat} className="mb-14">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-serif text-2xl text-kumkum italic">{cat}</h2>
            <div className="flex-1 ml-6 h-px bg-border" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.filter((s) => s.category === cat).map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="bg-card rounded-2xl p-6 border border-border/60 hover:border-saffron/40 hover:shadow-soft transition-all group flex flex-col"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-serif text-xl text-kumkum">{s.name}</h3>
                    <p className="font-serif text-sm text-earth/40 italic">{s.sanskritName}</p>
                  </div>
                  <ArrowRight className="size-4 text-earth/30 group-hover:text-saffron group-hover:translate-x-1 transition-all shrink-0" />
                </div>
                <p className="text-sm text-earth/60 leading-relaxed mb-5 flex-1">{s.description}</p>
                <div className="flex items-center justify-between text-xs pt-4 border-t border-border/60">
                  <span className="text-earth/50">{s.duration}</span>
                  <span className="font-semibold text-kumkum">from ₹{s.startingPrice.toLocaleString("en-IN")}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Services;
