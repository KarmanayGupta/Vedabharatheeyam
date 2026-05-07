import { LibraryItem } from "@/data/library";
import { BookOpen, Download, Headphones, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

const LibraryCard = ({
  item,
}: {
  item: LibraryItem;
}) => {
  const isAudio = item.type === "Audio";

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);

  const handleAudioToggle = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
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
            onClick={handleAudioToggle}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-saffron text-accent-foreground rounded-xl font-bold hover:scale-[1.01] transition-transform"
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
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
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