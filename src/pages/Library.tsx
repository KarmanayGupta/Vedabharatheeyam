// import { useMemo, useState } from "react";
// import { library, type LibraryItem } from "@/data/library";
// import { BookOpen, Headphones, Play, Pause, Download, Search } from "lucide-react";
// import { toast } from "sonner";

// type Tab = "All" | "PDF" | "Audio";

// const Library = () => {
//   const [tab, setTab] = useState<Tab>("All");
//   const [q, setQ] = useState("");
//   const [playing, setPlaying] = useState<string | null>(null);

//   const filtered = useMemo(() => {
//     return library.filter((i) => {
//       if (tab !== "All" && i.type !== tab) return false;
//       if (q && !i.title.toLowerCase().includes(q.toLowerCase())) return false;
//       return true;
//     });
//   }, [tab, q]);

//   return (
//     <div className="container py-12 lg:py-20">
//       <header className="max-w-3xl mb-12">
//         <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">Digital Library</p>
//         <h1 className="font-serif text-5xl lg:text-6xl text-kumkum italic leading-[1.05] mb-5">
//           Living scriptures, <br />beautifully presented.
//         </h1>
//         <p className="text-earth/70 text-lg leading-relaxed">
//           Stotrams, Suktas, ritual manuals and chanted Vedic audio — curated from authentic sources
//           and free to explore.
//         </p>
//       </header>

//       <div className="flex flex-col sm:flex-row gap-3 mb-10">
//         <div className="flex bg-secondary/50 rounded-xl p-1">
//           {(["All", "PDF", "Audio"] as Tab[]).map((t) => (
//             <button
//               key={t}
//               onClick={() => setTab(t)}
//               className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
//                 tab === t ? "bg-card shadow-soft text-kumkum" : "text-earth/60"
//               }`}
//             >
//               {t}
//             </button>
//           ))}
//         </div>
//         <div className="relative flex-1 max-w-md">
//           <Search className="size-4 text-earth/40 absolute left-4 top-1/2 -translate-y-1/2" />
//           <input
//             value={q}
//             onChange={(e) => setQ(e.target.value)}
//             placeholder="Search texts and audio…"
//             className="w-full pl-11 pr-4 py-2.5 bg-secondary/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
//           />
//         </div>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
//         {filtered.map((item) => (
//           <LibraryCard
//             key={item.id}
//             item={item}
//             playing={playing === item.id}
//             onPlay={() => setPlaying((p) => (p === item.id ? null : item.id))}
//           />
//         ))}
//         {filtered.length === 0 && (
//           <p className="col-span-full text-center text-earth/60 py-20">No items match your search.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// const LibraryCard = ({
//   item,
//   playing,
//   onPlay,
// }: {
//   item: LibraryItem;
//   playing: boolean;
//   onPlay: () => void;
// }) => {
//   const isAudio = item.type === "Audio";
//   return (
//     <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-saffron/40 hover:shadow-soft transition-all flex flex-col">
//       <div className="flex items-start justify-between mb-4">
//         <div className={`size-12 rounded-xl flex items-center justify-center ${isAudio ? "bg-saffron/15 text-saffron" : "bg-kumkum/10 text-kumkum"}`}>
//           {isAudio ? <Headphones className="size-5" /> : <BookOpen className="size-5" />}
//         </div>
//         <span className="text-[10px] font-bold uppercase tracking-widest text-earth/40">{item.category}</span>
//       </div>
//       <h3 className="font-serif text-xl text-kumkum mb-2 leading-tight">{item.title}</h3>
//       <p className="text-sm text-earth/60 leading-relaxed mb-4 flex-1">{item.description}</p>
//       <div className="flex items-center justify-between text-xs text-earth/50 mb-4">
//         <span>{item.language}</span>
//         <span>{isAudio ? item.duration : `${item.pages} pages`}</span>
//       </div>
//       {isAudio ? (
//         <button
//           onClick={onPlay}
//           className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-saffron text-accent-foreground rounded-xl font-bold hover:scale-[1.01] transition-transform"
//         >
//           {playing ? <><Pause className="size-4" /> Pause</> : <><Play className="size-4" /> Play</>}
//         </button>
//       ) : (
//         <button
//           onClick={() => toast.success(`${item.title} — download coming soon`)}
//           className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-kumkum text-sand rounded-xl font-bold hover:bg-saffron transition-colors"
//         >
//           <Download className="size-4" /> Open PDF
//         </button>
//       )}
//       {playing && (
//         <div className="mt-4 h-1.5 bg-secondary rounded-full overflow-hidden">
//           <div className="h-full w-1/3 bg-saffron animate-soft-pulse" />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Library;


import { useMemo, useRef, useState } from "react";
import { library, type LibraryItem } from "@/data/library";
import {
  BookOpen,
  Headphones,
  Play,
  Pause,
  Download,
  Search,
} from "lucide-react";

type Tab = "All" | "PDF" | "Audio";

const Library = () => {
  const [tab, setTab] = useState<Tab>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return library.filter((i) => {
      if (tab !== "All" && i.type !== tab) return false;

      if (q && !i.title.toLowerCase().includes(q.toLowerCase())) {
        return false;
      }

      return true;
    });
  }, [tab, q]);

  return (
    <div className="container py-12 lg:py-20">
      {/* HEADER */}
      <header className="max-w-3xl mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-saffron mb-4">
          Digital Library
        </p>

        <h1 className="font-serif text-5xl lg:text-6xl text-kumkum italic leading-[1.05] mb-5">
          Living scriptures,
          <br />
          beautifully presented.
        </h1>

        <p className="text-earth/70 text-lg leading-relaxed">
          Stotrams, Suktas, ritual manuals and chanted Vedic audio —
          curated from authentic sources and free to explore.
        </p>
      </header>

      {/* FILTERS */}
      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <div className="flex bg-secondary/50 rounded-xl p-1">
          {(["All", "PDF", "Audio"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                tab === t
                  ? "bg-card shadow-soft text-kumkum"
                  : "text-earth/60"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-md">
          <Search className="size-4 text-earth/40 absolute left-4 top-1/2 -translate-y-1/2" />

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search texts and audio…"
            className="w-full pl-11 pr-4 py-2.5 bg-secondary/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/40"
          />
        </div>
      </div>

      {/* CARDS */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <LibraryCard key={item.id} item={item} />
        ))}

        {filtered.length === 0 && (
          <p className="col-span-full text-center text-earth/60 py-20">
            No items match your search.
          </p>
        )}
      </div>
    </div>
  );
};

const LibraryCard = ({
  item,
}: {
  item: LibraryItem;
}) => {
  const isAudio = item.type === "Audio";

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);

  const handleAudioToggle = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    } catch (error) {
      console.error("Audio playback error:", error);
    }
  };

  return (
    <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-saffron/40 hover:shadow-soft transition-all flex flex-col">
      {/* TOP */}
      <div className="flex items-start justify-between mb-4">
        <div
          className={`size-12 rounded-xl flex items-center justify-center ${
            isAudio
              ? "bg-saffron/15 text-saffron"
              : "bg-kumkum/10 text-kumkum"
          }`}
        >
          {isAudio ? (
            <Headphones className="size-5" />
          ) : (
            <BookOpen className="size-5" />
          )}
        </div>

        <span className="text-[10px] font-bold uppercase tracking-widest text-earth/40">
          {item.category}
        </span>
      </div>

      {/* TITLE */}
      <h3 className="font-serif text-xl text-kumkum mb-2 leading-tight">
        {item.title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm text-earth/60 leading-relaxed mb-4 flex-1">
        {item.description}
      </p>

      {/* META */}
      <div className="flex items-center justify-between text-xs text-earth/50 mb-4">
        <span>{item.language}</span>

        <span>
          {isAudio ? item.duration : `${item.pages} pages`}
        </span>
      </div>

      {/* AUDIO */}
      {isAudio ? (
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleAudioToggle}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-saffron text-accent-foreground rounded-xl font-bold hover:scale-[1.01] active:scale-[0.99] transition-transform"
          >
            {playing ? (
              <>
                <Pause className="size-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="size-4" />
                Play
              </>
            )}
          </button>

          <audio
            ref={audioRef}
            controls
            className="w-full"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          >
            <source src={item.audioUrl} type="audio/mpeg" />
            Your browser does not support audio playback.
          </audio>
        </div>
      ) : (
        /* PDF */
        <a
          href={item.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-kumkum text-sand rounded-xl font-bold hover:bg-saffron transition-colors"
        >
          <Download className="size-4" />
          Open PDF
        </a>
      )}

      {/* PLAYING BAR */}
      {playing && isAudio && (
        <div className="mt-4 h-1.5 bg-secondary rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-saffron animate-soft-pulse" />
        </div>
      )}
    </div>
  );
};

export default Library;