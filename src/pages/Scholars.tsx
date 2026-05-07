import { useMemo, useState } from "react";
import { scholars } from "@/data/scholars";
import { ScholarCard } from "@/components/ScholarCard";
import { Search } from "lucide-react";

const allTraditions = Array.from(new Set(scholars.map((s) => s.tradition)));
const allServices = Array.from(new Set(scholars.flatMap((s) => s.services)));

const Scholars = () => {
  const [q, setQ] = useState("");
  const [tradition, setTradition] = useState<string>("All");
  const [service, setService] = useState<string>("All");

  const filtered = useMemo(() => {
    return scholars.filter((s) => {
      if (tradition !== "All" && s.tradition !== tradition) return false;
      if (service !== "All" && !s.services.includes(service)) return false;
      if (q.trim()) {
        const t = q.toLowerCase();
        return (
          s.name.toLowerCase().includes(t) ||
          s.location.toLowerCase().includes(t) ||
          s.languages.join(" ").toLowerCase().includes(t)
        );
      }
      return true;
    });
  }, [q, tradition, service]);

  return (
    <div className="container py-12 lg:py-20">
      <header className="max-w-3xl mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">Scholar Directory</p>
        <h1 className="font-serif text-5xl lg:text-6xl text-kumkum italic leading-[1.05] mb-5">
          Acharyas of <span className="not-italic">authentic lineage.</span>
        </h1>
        <p className="text-earth/70 text-lg leading-relaxed">
          Every scholar is verified for tradition, training, and ritual proficiency. Filter by
          ritual or tradition to find the right guide for your family.
        </p>
      </header>

      <div className="bg-card border border-border/60 rounded-2xl p-4 md:p-5 mb-10 grid md:grid-cols-[1fr_auto_auto] gap-3 shadow-soft">
        <div className="relative">
          <Search className="size-4 text-earth/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, language, or place"
            className="w-full pl-11 pr-4 py-3 bg-secondary/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
          />
        </div>
        <select
          value={tradition}
          onChange={(e) => setTradition(e.target.value)}
          className="px-4 py-3 bg-secondary/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
        >
          <option>All</option>
          {allTraditions.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="px-4 py-3 bg-secondary/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
        >
          <option value="All">All Rituals</option>
          {allServices.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-earth/60 py-20">No scholars match your filters.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((s) => <ScholarCard key={s.id} scholar={s} />)}
        </div>
      )}
    </div>
  );
};

export default Scholars;
