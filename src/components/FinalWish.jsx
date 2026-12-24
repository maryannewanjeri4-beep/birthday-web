export default function FinalWish({ heading, body, onRestart, backgroundImage }) {
  return (
    <div className="relative isolate min-h-[440px] overflow-hidden rounded-[2rem] border-2 border-gold/80 shadow-[0_24px_70px_rgba(31,58,44,0.28)]">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt=""
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            style={{ objectPosition: "55% 42%" }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ivory/82 via-ivory/38 to-ivory/2 sm:via-ivory/28" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest/12 via-transparent to-ivory/5" />
        </>
      )}

      <div className="absolute inset-3 pointer-events-none rounded-[1.55rem] border border-ivory/70" />

      <div className="relative z-10 flex min-h-[440px] flex-col items-end justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-lg rounded-3xl border border-ivory/80 bg-ivory/88 px-6 py-7 text-left shadow-2xl backdrop-blur-[2px] sm:max-w-[365px] sm:translate-x-3 sm:px-7">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">
            To be continued...
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-forest sm:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-forest/95">
            {body}
          </p>
          <button
            onClick={onRestart}
            className="mt-6 cursor-pointer rounded-full bg-rose px-6 py-3 text-sm font-medium text-ivory shadow-lg transition hover:-translate-y-0.5 hover:opacity-90"
          >
            Replay from the beginning
          </button>
        </div>
      </div>
    </div>
  );
}
