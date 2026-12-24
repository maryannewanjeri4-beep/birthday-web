export default function StartScreen({ onStart }) {
  return (
    <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-gold/80 bg-[linear-gradient(145deg,#123D3A,#1E6F67)] px-6 py-10 shadow-[0_24px_70px_rgba(18,61,58,0.38)] sm:px-10">
      <div className="absolute inset-3 pointer-events-none rounded-[1.55rem] border border-ivory/20" />

      <div className="relative space-y-6">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">
          A Story In Bloom
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-ivory">
          Happy Birthday, Mum...<br />Since I knew you
        </h1>
        <p className="mx-auto max-w-xs text-base italic text-[#E9DDAF]">
          Turn your sound up and follow the vine through the chapters of your life.
        </p>
        <button
          onClick={onStart}
          className="cursor-pointer rounded-full border border-gold/70 bg-gold px-7 py-3 text-lg font-medium text-[#123D3A] shadow-lg transition hover:-translate-y-1 hover:bg-[#C9A95C]"
        >
          Start her story
        </button>
      </div>
    </div>
  );
}
