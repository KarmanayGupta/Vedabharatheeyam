import { useState } from "react";
import { stories } from "@/data/stories";
import { Play, Pause, Sparkles, Clock, Heart } from "lucide-react";
import kidsImg from "@/assets/kids-stories.jpg";

const Kids = () => {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <>
      <section className="container pt-12 lg:pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">Kids Zone · Bala Samskara</p>
            <h1 className="font-serif text-5xl lg:text-6xl text-kumkum leading-[1.05] mb-6">
              Stories that <span className="italic text-saffron">plant dharma.</span>
            </h1>
            <p className="text-lg text-earth/70 leading-relaxed max-w-xl mb-8">
              Beautifully narrated tales from the Puranas and Itihasas — produced in our own
              digital studio, made for little ears and curious hearts.
            </p>
            <div className="flex items-center gap-6 text-sm text-earth/60">
              <span className="inline-flex items-center gap-2"><Sparkles className="size-4 text-saffron" /> 200+ stories</span>
              <span className="inline-flex items-center gap-2"><Heart className="size-4 text-saffron" /> Ages 3–12</span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-kumkum">
              <img src={kidsImg} alt="Children listening to stories" loading="lazy" width={1024} height={768} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="font-serif text-3xl text-kumkum italic mb-8">Today's stories</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stories.map((s) => (
            <article key={s.id} className="bg-card border border-border/60 rounded-3xl p-6 flex flex-col hover:border-saffron/40 hover:shadow-soft transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-saffron/10 text-saffron text-[11px] font-bold uppercase tracking-widest">
                  Ages {s.ageRange}
                </span>
                <span className="text-xs text-earth/50 inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" /> {s.duration}
                </span>
              </div>
              <h3 className="font-serif text-2xl text-kumkum mb-2 leading-tight">{s.title}</h3>
              <p className="text-sm text-earth/60 leading-relaxed mb-4 flex-1">{s.description}</p>
              <div className="flex items-center justify-between text-xs text-earth/50 mb-5 pt-4 border-t border-border/60">
                <span className="font-serif italic">{s.source}</span>
                <span className="font-semibold text-saffron">{s.moral}</span>
              </div>
              <button
                onClick={() => setPlaying((p) => (p === s.id ? null : s.id))}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-saffron text-accent-foreground rounded-xl font-bold shadow-saffron hover:scale-[1.01] transition-transform"
              >
                {playing === s.id ? <><Pause className="size-4" /> Pause Story</> : <><Play className="size-4" /> Listen</>}
              </button>
              {playing === s.id && (
                <div className="mt-4 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-saffron animate-soft-pulse" />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Kids;
