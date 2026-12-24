import { useState } from "react";

const isVideo = (src = "") => /\.(mp4|webm|mov|ogg)$/i.test(src);

export default function MemoryModal({ chapter, itemIndex, onSelect, onClose, onPlay, onEnded }) {
  const [missing, setMissing] = useState(false);

  if (!chapter) return null;

  const items = chapter.items || [];
  const src = items[itemIndex] || "";
  const video = isVideo(src);

  const step = (dir) => {
    setMissing(false);
    onEnded?.();
    onSelect((itemIndex + dir + items.length) % items.length);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-forest/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-ivory text-forest border-2 border-gold rounded-2xl max-w-md w-full p-5 shadow-2xl relative text-center"
      >
        <button
          onClick={onClose}
          aria-label="Close memory"
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-sage/60 text-forest hover:bg-sage flex items-center justify-center cursor-pointer font-sans"
        >
          ✕
        </button>

        <p className="text-xs uppercase tracking-widest text-gold font-sans font-semibold">
          {chapter.era} • Leaf {itemIndex + 1} of {items.length}
        </p>
        <h3 className="text-xl font-bold text-forest mt-1 mb-4">
          {chapter.title}
        </h3>

        {missing ? (
          <div className="h-60 flex flex-col items-center justify-center bg-sage/40 rounded-xl border border-dashed border-vine/40 p-4 text-sm text-forest/70">
            <p className="font-semibold">Memory placeholder ({video ? "video" : "photo"})</p>
            <p className="text-xs mt-1">{src}</p>
          </div>
        ) : video ? (
          <video
            key={src}
            src={src}
            controls
            autoPlay
            playsInline
            onError={() => setMissing(true)}
            onPlay={onPlay}
            onEnded={onEnded}
            className="w-full max-h-80 rounded-xl bg-black"
          />
        ) : (
          <img
            key={src}
            src={src}
            alt={chapter.title}
            onError={() => setMissing(true)}
            className="w-full max-h-80 object-cover rounded-xl shadow-sm"
          />
        )}

        {chapter.note && (
          <p className="text-sm italic text-forest/80 mt-4">{chapter.note}</p>
        )}

        {items.length > 1 && (
          <div className="flex justify-between items-center mt-5 pt-3 border-t border-sage">
            <button
              onClick={() => step(-1)}
              className="px-4 py-1.5 text-sm border border-vine text-vine rounded-full hover:bg-sage/40 cursor-pointer"
            >
              ‹ Prev Leaf
            </button>
            <button
              onClick={() => step(1)}
              className="px-4 py-1.5 text-sm bg-vine text-ivory rounded-full hover:opacity-90 cursor-pointer"
            >
              Next Leaf ›
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
