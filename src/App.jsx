import { useRef, useState } from "react";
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

  const audioRef = useRef(null);

  const playTrack = (src, startTime = 0) => {
    const audio = audioRef.current;
    if (!audio || !src) return;

    const absoluteSrc = new URL(src, window.location.origin).href;
    if (!audio.src || !audio.src.endsWith(src)) {
      audio.src = absoluteSrc;
      audio.load();
      audio.addEventListener("loadedmetadata", () => {
        audio.currentTime = startTime;
        audio.play().catch(() => {});
      }, { once: true });
    } else {
      audio.play().catch(() => {});
    }
  };

  const pauseMusic = () => {
    audioRef.current?.pause();
  };

  const activateChapter = (chapterIdx) => {
    if (chapterIdx !== activeChapter) {
      setActiveChapter(chapterIdx);
    }
    playTrack(scenes[chapterIdx]?.song, scenes[chapterIdx]?.startAt);
  };

  const handleStart = () => {
    setStarted(true);
    setFinished(false);
    setActiveChapter(0);
    playTrack(scenes[0]?.song, scenes[0]?.startAt);
  };

  const handleOpenLeaf = (chapterIdx, itemIdx) => {
    activateChapter(chapterIdx);
    setOpenMemory({ chapterIdx, itemIdx });
  };

  const handleOpenWish = () => {
    setFinished(true);
    playTrack(finalMessage.song, finalMessage.startAt);
  };

  const colour = finished || (started && activeChapter >= COLOUR_START_INDEX);

  return (
    <div
      className={`min-h-screen bg-ivory text-forest font-serif flex flex-col items-center justify-center px-4 py-10 transition-all duration-2000 ${
        colour ? "grayscale-0" : "grayscale"
      }`}
    >
      <audio ref={audioRef} loop />

      <main className="w-full max-w-lg text-center">
        {!started ? (
          <StartScreen onStart={handleStart} />
        ) : finished ? (
          <FinalWish
            heading={finalMessage.heading}
            body={finalMessage.body}
            backgroundImage={scenes[3].items[4]}
            onRestart={handleStart}
          />
        ) : (
          <VineTimeline
            scenes={scenes}
            activeChapter={activeChapter}
            onSelectChapter={activateChapter}
            onOpenLeaf={handleOpenLeaf}
            onOpenWish={handleOpenWish}
            onNextChapter={(chapterIdx) => {
              activateChapter(chapterIdx);
              document.getElementById(`chapter-${chapterIdx}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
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
            playTrack(
              scenes[openMemory.chapterIdx]?.song,
              scenes[openMemory.chapterIdx]?.startAt
            );
            setOpenMemory(null);
          }}
          onPlay={pauseMusic}
          onEnded={() =>
            playTrack(
              scenes[openMemory.chapterIdx]?.song,
              scenes[openMemory.chapterIdx]?.startAt
            )
          }
        />
      )}
    </div>
  );
}
