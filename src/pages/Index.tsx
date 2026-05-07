import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, BookOpen, Calendar, Sparkles, Users } from "lucide-react";
import heroImg from "@/assets/hero-ritual.jpg";
import kidsImg from "@/assets/kids-stories.jpg";
import libraryImg from "@/assets/library.jpg";
import { scholars } from "@/data/scholars";
import { services } from "@/data/services";
import { ScholarCard } from "@/components/ScholarCard";
import { useAmbientAudio } from "@/components/AmbientAudio";

const Index = () => {
  const { playChant } = useAmbientAudio();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow -z-10 animate-soft-pulse" />
        <div className="container pt-12 lg:pt-20 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-saffron/10 border border-saffron/20 rounded-full mb-8">
              <span className="size-2 bg-saffron rounded-full animate-soft-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-saffron">
                The Echo of Ancient Wisdom
              </span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-kumkum leading-[0.95] tracking-tight mb-8">
              Awaken Your <br />
              <span className="italic text-saffron">Spiritual Core.</span>
            </h1>
            <p className="text-lg lg:text-xl text-earth/70 max-w-[55ch] leading-relaxed mb-10">
              Connect with verified Vedic scholars for sacred rituals, immerse in our digital
              library of scriptures, and root your children in timeless stories — all from one
              trusted sanctuary.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/scholars"
                onClick={() => playChant()}
                className="inline-flex items-center gap-2 px-8 py-4 bg-saffron text-accent-foreground rounded-2xl font-bold shadow-saffron hover:scale-[1.02] transition-transform"
              >
                Find a Scholar <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-kumkum/15 text-kumkum rounded-2xl font-bold hover:bg-kumkum/5 transition-colors"
              >
                Browse Rituals
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-8 text-sm text-earth/60">
              <div>
                <p className="font-serif text-3xl text-kumkum">108+</p>
                <p className="text-xs uppercase tracking-widest">Verified Acharyas</p>
              </div>
              <div className="h-10 w-px bg-kumkum/10" />
              <div>
                <p className="font-serif text-3xl text-kumkum">12k+</p>
                <p className="text-xs uppercase tracking-widest">Rituals Conducted</p>
              </div>
              <div className="h-10 w-px bg-kumkum/10 hidden sm:block" />
              <div className="hidden sm:block">
                <p className="font-serif text-3xl text-kumkum">450+</p>
                <p className="text-xs uppercase tracking-widest">Sacred Texts</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-fade-up [animation-delay:200ms]">
            <div className="aspect-[4/5] bg-kumkum rounded-3xl overflow-hidden shadow-kumkum relative">
              <img
                src={heroImg}
                alt="Sacred Vedic homam ritual with offerings into a fire"
                width={1080}
                height={1350}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-kumkum/90 via-kumkum/10 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="font-serif text-2xl lg:text-3xl text-sand italic mb-2 leading-snug">
                  "Dharmo Rakshati Rakshitah"
                </p>
                <p className="text-sand/70 text-xs tracking-widest uppercase">
                  Dharma protects those who protect it
                </p>
              </div>
            </div>
            <div className="absolute -top-6 -left-6 hidden md:flex items-center gap-3 bg-card px-4 py-3 rounded-2xl shadow-soft border border-border/60">
              <div className="size-9 rounded-full bg-saffron/15 flex items-center justify-center">
                <BadgeCheck className="size-5 text-saffron" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-earth/50">Lineage</p>
                <p className="text-sm font-semibold text-kumkum">Verified Scholars</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="bg-earth text-sand py-24">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold mb-4">Pillars</p>
              <h2 className="font-serif text-4xl lg:text-5xl italic">A vibrant path to devotion.</h2>
            </div>
            <p className="text-sand/60 max-w-md leading-relaxed">
              Every aspect of Vedic life — from sacred fire to little stories — gathered in one
              trusted sanctuary.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ModuleTile
              eyebrow="Module I"
              title="Sacred Rituals"
              icon={<Sparkles className="size-5" />}
              description="Book Homams, Aksharabhyasam, Upanayanam, Weddings & Pariharas with certified scholars."
              cta="Browse Rituals"
              to="/services"
            />
            <ModuleTile
              eyebrow="Module II"
              title="Scholar Directory"
              icon={<Users className="size-5" />}
              description="Discover Acharyas across traditions — filter by ritual, language and lineage."
              cta="Find a Scholar"
              to="/scholars"
              variant="saffron"
            />
            <ModuleTile
              eyebrow="Module III"
              title="Digital Library"
              icon={<BookOpen className="size-5" />}
              description="Stotrams, Suktas, ritual manuals and Vedic audio — open and free to explore."
              cta="Open Library"
              to="/library"
            />
            <ModuleTile
              eyebrow="Module IV"
              title="Kids' Stories"
              icon={<Calendar className="size-5" />}
              description="Animated Puranic stories and slokas for the curious young mind."
              cta="Enter Kids Zone"
              to="/kids"
              variant="gold"
            />
            <FeatureCard
              image={libraryImg}
              title="Living scriptures, beautifully presented."
              copy="Curated from authentic sources, our library makes the Vedic corpus accessible to every modern household."
              to="/library"
            />
          </div>
        </div>
      </section>

      {/* Scholars preview */}
      <section className="container py-24">
        <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-3">Acharyas</p>
            <h2 className="font-serif text-4xl lg:text-5xl text-kumkum italic">Trusted by lineage.</h2>
          </div>
          <Link
            to="/scholars"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-kumkum border-b-2 border-saffron/40 pb-1 hover:border-saffron"
          >
            View all <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scholars.map((s) => (
            <ScholarCard key={s.id} scholar={s} />
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-secondary/40 py-24">
        <div className="container">
          <div className="flex items-end justify-between mb-12 gap-6 flex-wrap">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-3">Sacred Services</p>
              <h2 className="font-serif text-4xl lg:text-5xl text-kumkum italic">Ceremonies for every threshold.</h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-kumkum border-b-2 border-saffron/40 pb-1 hover:border-saffron"
            >
              All rituals <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className="bg-card rounded-2xl p-6 border border-border/50 hover:border-saffron/40 hover:shadow-soft transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-saffron mb-1">{s.category}</p>
                    <h3 className="font-serif text-xl text-kumkum">{s.name}</h3>
                    <p className="font-serif text-sm text-earth/40 italic">{s.sanskritName}</p>
                  </div>
                  <ArrowRight className="size-4 text-earth/30 group-hover:text-saffron group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-earth/60 leading-relaxed mb-4">{s.description}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-earth/50">{s.duration}</span>
                  <span className="font-semibold text-kumkum">from ₹{s.startingPrice.toLocaleString("en-IN")}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Kids CTA */}
      <section className="container py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center bg-gradient-saffron rounded-3xl overflow-hidden p-2">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img src={kidsImg} alt="Children listening to dharma stories" loading="lazy" width={1024} height={768} className="w-full h-full object-cover" />
          </div>
          <div className="p-8 lg:p-12 text-accent-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 opacity-80">Kids Zone</p>
            <h2 className="font-serif text-4xl lg:text-5xl italic mb-6 leading-tight">
              Plant seeds of dharma early.
            </h2>
            <p className="opacity-90 leading-relaxed mb-8 max-w-md">
              Beautifully narrated Puranic stories, slokas and value-based tales — produced in our
              own digital studio, made for little ears.
            </p>
            <Link
              to="/kids"
              className="inline-flex items-center gap-2 px-8 py-4 bg-earth text-sand rounded-2xl font-bold hover:bg-kumkum transition-colors"
            >
              Enter Kids Zone <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

const ModuleTile = ({
  eyebrow,
  title,
  description,
  cta,
  to,
  icon,
  variant = "default",
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  to: string;
  icon: React.ReactNode;
  variant?: "default" | "saffron" | "gold";
}) => {
  const styles =
    variant === "saffron"
      ? "bg-saffron text-accent-foreground"
      : variant === "gold"
      ? "bg-gold/95 text-earth"
      : "bg-white/[0.04] border border-white/10 hover:border-saffron/40 text-sand";
  const iconBg = variant === "default" ? "bg-saffron/15 text-saffron" : "bg-earth/10 text-earth";
  const linkColor = variant === "default" ? "text-saffron" : "text-earth";

  return (
    <div className={`relative rounded-3xl p-8 flex flex-col min-h-[280px] ease-sacred transition-all ${styles}`}>
      <div className={`size-11 rounded-full mb-6 flex items-center justify-center ${iconBg}`}>{icon}</div>
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60 mb-2">{eyebrow}</p>
      <h3 className="font-serif text-2xl mb-3">{title}</h3>
      <p className={`text-sm leading-relaxed mb-6 ${variant === "default" ? "text-sand/70" : "opacity-80"}`}>
        {description}
      </p>
      <Link to={to} className={`mt-auto inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider ${linkColor}`}>
        {cta} <ArrowRight className="size-4" />
      </Link>
    </div>
  );
};

const FeatureCard = ({ image, title, copy, to }: { image: string; title: string; copy: string; to: string }) => (
  <div className="md:col-span-2 lg:col-span-2 relative rounded-3xl overflow-hidden bg-kumkum min-h-[280px] flex">
    <img src={image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity" />
    <div className="relative p-8 lg:p-12 flex flex-col justify-end max-w-2xl">
      <h3 className="font-serif text-3xl lg:text-4xl italic mb-4 text-sand">{title}</h3>
      <p className="text-sand/70 leading-relaxed mb-6">{copy}</p>
      <Link to={to} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-gold">
        Open Library <ArrowRight className="size-4" />
      </Link>
    </div>
  </div>
);

export default Index;
