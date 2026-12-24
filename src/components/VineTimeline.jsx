export default function VineTimeline({
  scenes,
  activeChapter,
  onSelectChapter,
  onOpenLeaf,
  onOpenWish,
  onNextChapter,
  isColour = false,
}) {
  return (
    <div className="relative py-10 px-4 max-w-2xl mx-auto select-none overflow-hidden">
      {/* Gentle Floating Petals & Leaf Sway Animations */}
      <style>{`
        @keyframes petalFloat {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 0; }
          20% { opacity: 0.75; }
          80% { opacity: 0.75; }
          100% { transform: translateY(140px) rotate(220deg); opacity: 0; }
        }
        @keyframes leafSway {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(2deg); }
        }
        .animate-petal { animation: petalFloat 7s ease-in-out infinite; }
        .animate-sway { animation: leafSway 4s ease-in-out infinite; }
      `}</style>

      {/* Soft Floating Petals (Appear when the story flourishes into colour) */}
      {isColour && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          {[
            { left: "18%", top: "12%", delay: "0s" },
            { left: "78%", top: "24%", delay: "1.8s" },
            { left: "26%", top: "48%", delay: "3.2s" },
            { left: "72%", top: "65%", delay: "1.1s" },
            { left: "42%", top: "82%", delay: "2.5s" },
          ].map((p, i) => (
            <span
              key={i}
              style={{ left: p.left, top: p.top, animationDelay: p.delay }}
              className="animate-petal absolute w-3 h-2 bg-rose/45 rounded-tl-full rounded-br-full shadow-xs"
            />
          ))}
        </div>
      )}

      {/* Lush Braided Center Vine */}
      <svg
        className="absolute left-1/2 top-4 bottom-24 -translate-x-1/2 w-44 h-[calc(100%-7.5rem)] pointer-events-none text-vine/35 sm:text-vine transition-colors duration-1000"
        viewBox="0 0 180 1000"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {/* Main thick organic stem */}
        <path
          d="M90 0 C135 125 45 250 90 375 C135 500 45 625 90 750 C130 875 60 940 90 1000"
          stroke="currentColor"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        {/* Intertwining runner vine */}
        <path
          d="M90 15 C50 140 130 265 90 390 C50 515 130 640 90 765 C55 880 115 945 90 1000"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />

        {/* Curly climbing tendrils */}
        <path
          d="M108 110 C142 98 158 128 138 144 C124 155 110 140 124 130"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M72 260 C38 248 22 278 42 294 C56 305 70 290 56 280"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M108 460 C145 448 160 480 140 496 C126 507 112 492 126 482"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M72 640 C35 628 20 660 40 676 C54 687 68 672 54 662"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Chapters List */}
      <div className="space-y-24">
        {scenes.map((chapter, cIdx) => {
          const isLeft = cIdx % 2 === 0;
          const isActive = activeChapter === cIdx;

          return (
            <div
              id={`chapter-${cIdx}`}
              data-chapter-index={cIdx}
              key={chapter.era}
              className="relative scroll-mt-8"
            >
              {/* Center Vine Node (Turns into a blooming flower in colour mode) */}
              <button
                type="button"
                onClick={() => onSelectChapter(cIdx)}
                aria-label={`Select ${chapter.era}`}
                className={`hidden sm:flex items-center justify-center absolute left-1/2 top-6 -translate-x-1/2 z-30 w-7 h-7 rounded-full border-4 border-ivory shadow-md cursor-pointer transition-all duration-700 ${
                  isActive
                    ? "bg-rose scale-125 ring-4 ring-rose/30"
                    : "bg-vine hover:scale-110"
                }`}
              >
                {isColour && <Flower size="w-8 h-8" delay={`${cIdx * 150}ms`} />}
              </button>

              {/* Extra Blossoms Along the Vine (Bloom when colour arrives) */}
              <div
                aria-hidden="true"
                className={`hidden sm:block absolute left-1/2 -bottom-12 z-20 pointer-events-none transition-all duration-1000 ${
                  isLeft ? "translate-x-4" : "-translate-x-10"
                }`}
              >
                <Flower
                  size="w-7 h-7"
                  bloomed={isColour}
                  delay={`${cIdx * 200 + 250}ms`}
                />
              </div>

              {/* Chapter Block (Alternates Left/Right on Desktop) */}
              <div
                onClick={() => onSelectChapter(cIdx)}
                className={`relative z-20 w-full sm:w-[44%] cursor-pointer ${
                  isLeft ? "sm:mr-auto" : "sm:ml-auto"
                }`}
              >
                {/* High-Contrast Title Card */}
                <div
                  className={`bg-ivory/95 backdrop-blur-xs p-4 rounded-2xl border shadow-sm transition-all duration-500 ${
                    isActive
                      ? "border-rose shadow-md -translate-y-0.5"
                      : "border-vine/25 hover:border-vine/50"
                  } ${isLeft ? "sm:text-left" : "sm:text-right"}`}
                >
                  <div className={`flex items-center gap-3 ${isLeft ? "" : "sm:flex-row-reverse"}`}>
                    {chapter.identifier && (
                      <img
                        src={chapter.identifier}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-xl object-cover ring-2 ring-vine/20 shadow-sm"
                      />
                    )}
                    <div className={`min-w-0 flex-1 ${isLeft ? "sm:text-left" : "sm:text-right"}`}>
                      <p className="text-xs uppercase tracking-widest text-gold font-sans font-bold">
                        {chapter.era}
                      </p>
                      <h2
                        className={`text-xl font-bold mt-1 transition-colors ${
                          isActive ? "text-rose" : "text-forest"
                        }`}
                      >
                        {chapter.title}
                      </h2>
                      <p className="text-sm italic text-forest/85 mt-1">
                        {chapter.note}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Branch Offshoot + Drop-Down Stem & Alternating Leaves */}
                <div className="relative mt-4 pt-3 pb-2 flex flex-col items-center">
                  {/* Curved Branch Connecting Center Vine to Leaf Stem */}
                  <svg
                    className={`hidden sm:block absolute -top-3 w-32 h-12 pointer-events-none text-vine ${
                      isLeft ? "left-1/2" : "right-1/2 -scale-x-100"
                    }`}
                    viewBox="0 0 128 48"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M126 6 C80 6, 36 16, 2 44"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Tiny Blossom Perched on the Branch */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:block absolute -top-2 z-20 pointer-events-none ${
                      isLeft ? "left-[66%]" : "right-[66%]"
                    }`}
                  >
                    <Flower
                      size="w-6 h-6"
                      bloomed={isColour}
                      delay={`${cIdx * 180 + 400}ms`}
                    />
                  </div>

                  {/* Organic Vertical Leaf Stem */}
                  <div className="absolute top-3 bottom-2 left-1/2 -translate-x-1/2 w-[2.5px] bg-vine/70 rounded-full" />

                  <div className="w-full space-y-3">
                    {chapter.items.map((item, itemIdx) => {
                      const leafOnLeft = itemIdx % 2 === 0;
                      const label =
                        typeof item === "string"
                          ? `Moment ${itemIdx + 1}`
                          : item.label;

                      return (
                        <div
                          key={itemIdx}
                          className="relative grid grid-cols-2 items-center"
                        >
                          {/* Joint Node on Stem */}
                          <span className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-vine border border-ivory" />

                          {/* Left Leaf Slot */}
                          <div className="flex justify-end pr-3">
                            {leafOnLeft && (
                              <Leaf
                                label={label}
                                isLeft={true}
                                isColour={isColour}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenLeaf(cIdx, itemIdx);
                                }}
                              />
                            )}
                          </div>

                          {/* Right Leaf Slot */}
                          <div className="flex justify-start pl-3">
                            {!leafOnLeft && (
                              <Leaf
                                label={label}
                                isLeft={false}
                                isColour={isColour}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onOpenLeaf(cIdx, itemIdx);
                                }}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {cIdx < scenes.length - 1 && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onNextChapter(cIdx + 1);
                  }}
                  className="relative z-30 mx-auto mt-8 flex items-center gap-2 rounded-full border border-gold/60 bg-ivory/95 px-5 py-2.5 text-xs font-sans font-semibold tracking-wide text-forest shadow-md transition hover:-translate-y-1 hover:border-rose hover:text-rose"
                >
                  Continue to {scenes[cIdx + 1].era}
                  <span aria-hidden="true">↓</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="relative z-30 mt-16 flex flex-col items-center">
        <div className="mb-[-4px] h-8 w-1 rounded-full bg-vine" />
        <button
          type="button"
          onClick={onOpenWish}
          className="cursor-pointer rounded-full bg-rose px-8 py-3.5 font-semibold tracking-wide text-ivory shadow-lg transition hover:scale-105"
        >
          Open Birthday Wish
        </button>
      </div>
    </div>
  );
}

function Flower({ size = "w-8 h-8", bloomed = true, delay = "0ms" }) {
  return (
    <span
      className={`relative block ${size} origin-center transition-all duration-700 ${bloomed ? "scale-100 opacity-100" : "scale-50 opacity-30"}`}
      style={{ transitionDelay: delay }}
      aria-hidden="true"
    >
      {[0, 72, 144, 216, 288].map((rotation) => (
        <span
          key={rotation}
          className="absolute left-1/2 top-1/2 w-[42%] h-[42%] -translate-x-1/2 -translate-y-[78%] origin-[50%_78%] rounded-tl-full rounded-br-full bg-rose/80"
          style={{ transform: `translate(-50%, -78%) rotate(${rotation}deg)` }}
        />
      ))}
      <span className="absolute left-1/2 top-1/2 w-[24%] h-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
    </span>
  );
}

function Leaf({ label, isLeft, isColour, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex h-12 w-[128px] sm:w-[148px] items-center justify-center gap-2 px-3 text-xs font-sans font-semibold text-forest shadow-sm border border-vine/35 transition-all duration-300 hover:-translate-y-1 hover:bg-vine hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose ${
        isColour ? "bg-rose/10" : "bg-sage/95"
      } ${isLeft ? "text-left" : "text-right"}`}
      style={{
        borderRadius: isLeft ? "70% 12% 70% 12%" : "12% 70% 12% 70%",
      }}
      aria-label={`Open ${label}`}
    >
      <span className="h-[1.5px] w-3 shrink-0 rounded-full bg-vine transition group-hover:bg-ivory/80" />
      <span className="truncate">{label}</span>
    </button>
  );
}

