import { useEffect, useRef, useState } from 'react'
import { scenes, COLOUR_START_INDEX, finalMessage } from "./scenes";
import StartScreen from "./components/StartScreen";
import VineTimeline from "./components/VineTimeline";
import MemoryModal from "./components/MemoryModal";
import FinalWish from "./components/FinalWish";


export default function App() {
  const [started, setStarted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [openMemory, setOpenMemory] = useState(null);
  const [finished, setFinished] = useState(false);
  const [track, setTrack] = useState({ src: "", startAt: 0 });

  const song = useRef(null);

  const playSafe = (audioEl) => {
    if (audioEl) audioEl.play().catch(() => {});
  };

  const pauseMusic = () => {
    song.current?.pause();
  };

  const activateChapter = (chapterIdx, shouldScroll = false) => {
    if (chapterIdx !== activeChapter) {
      const chapter = scenes[chapterIdx];
      setActiveChapter(chapterIdx);
      setTrack({ src: chapter.song, startAt: chapter.startAt || 0 });
    }

    if (shouldScroll) {
      document.getElementById(`chapter-${chapterIdx}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleStart = () => {
    setStarted(true);
    setFinished(false);
    setActiveChapter(0);
    setTrack({ src: scenes[0].song, startAt: scenes[0].startAt || 0 });
  };

  const handleOpenLeaf = (chapterIdx, itemIdx) => {
    activateChapter(chapterIdx);
    setOpenMemory({ chapterIdx, itemIdx });
  };

  const handleOpenWish = () => {
    setFinished(true);
    setTrack({ src: finalMessage.song, startAt: finalMessage.startAt || 0 });
  };

  const colour = finished || (started && activeChapter >= COLOUR_START_INDEX);

  useEffect(() => {
    const audio = song.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    audio.load();

    const startTrack = () => {
      if (track.startAt > 0 && Number.isFinite(audio.duration) && audio.duration > track.startAt) {
        audio.currentTime = track.startAt;
      }
      playSafe(audio);
    };

    audio.addEventListener("loadedmetadata", startTrack, { once: true });

    return () => {
      audio.removeEventListener("loadedmetadata", startTrack);
      audio.pause();
      audio.currentTime = 0;
    };
  }, [track.src, track.startAt]);

  useEffect(() => {
    if (!started || finished) return;

    const chapters = Array.from(document.querySelectorAll("[data-chapter-index]"));
    if (!chapters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        const chapterIdx = Number(visible.target.dataset.chapterIndex);
        if (chapterIdx !== activeChapter) {
          const chapter = scenes[chapterIdx];
          setActiveChapter(chapterIdx);
          setTrack({ src: chapter.song, startAt: chapter.startAt || 0 });
        }
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: [0.15, 0.35, 0.6] }
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, [started, finished, activeChapter]);

  return (
    <div
      className={`min-h-screen font-serif flex flex-col items-center justify-center px-4 py-10 text-forest transition-all duration-2000 ${
        colour
          ? "grayscale-0 bg-[radial-gradient(circle_at_top_left,rgba(220,227,216,0.90),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(181,84,108,0.22),transparent_42%),linear-gradient(135deg,#F4F1E8,#FAF8F6)]"
          : "grayscale bg-[radial-gradient(circle_at_top_left,rgba(220,227,216,0.65),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(181,84,108,0.14),transparent_42%),#FAF8F6]"
      }`}
    >
      <audio
        key={track.src}
        ref={song}
        src={track.src}
        loop
      />

      <main className="w-full max-w-2xl text-center">
        <header className="mb-8 select-none">
          <p
            className="text-4xl font-bold leading-tight text-gold sm:text-5xl"
            style={{
              fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
              textShadow: "0 2px 18px rgba(184,148,79,0.35)",
            }}
          >
            Happy Birthday, Mum
          </p>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3 text-rose">
            <span className="h-px w-16 bg-gold/70" />
            <span className="text-xl">♡</span>
            <span className="h-px w-16 bg-gold/70" />
          </div>
        </header>

        {!started ? (
          <StartScreen onStart={handleStart} />
        ) : finished ? (
          <FinalWish
            heading={finalMessage.heading}
            body={finalMessage.body}
            backgroundImage="/photos/photo-18.jpeg"
            onRestart={handleStart}
          />
        ) : (
          <VineTimeline
            scenes={scenes}
            activeChapter={activeChapter}
            onSelectChapter={(chapterIdx) => activateChapter(chapterIdx, true)}
            onNextChapter={(chapterIdx) => activateChapter(chapterIdx, true)}
            onOpenLeaf={handleOpenLeaf}
            onOpenWish={handleOpenWish}
            isColour={colour}
          />
        )}
      </main>

      {openMemory && (
        <MemoryModal
          chapter={scenes[openMemory.chapterIdx]}
          itemIndex={openMemory.itemIdx}
          onSelect={(newItemIdx) =>
            setOpenMemory({ ...openMemory, itemIdx: newItemIdx })
          }
          onClose={() => {
            playSafe(song.current);
            setOpenMemory(null);
          }}
          onPlay={pauseMusic}
          onEnded={() => playSafe(song.current)}
        />
      )}
    </div>
  );
}



