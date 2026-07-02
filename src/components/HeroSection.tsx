export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      {/* Main hero image */}
      <img
        src="/images/topimage.webp"
        alt="Chicky Run welcome bonus"
        className="block w-full"
      />

      {/* Top dark overlay for readable text */}
      <div className="absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-black/90 via-red-950/55 to-transparent" />

      {/* Bonus text */}
      <div className="absolute left-0 right-0 top-10 z-10 px-4 text-center sm:top-24">
        <h1 className="mx-auto max-w-[560px] text-[27px] font-black uppercase leading-[1.02] tracking-tight text-white drop-shadow-[0_4px_0_rgba(80,0,0,0.9)] sm:text-[40px]">
          New Players Get
          <span className="block text-[31px] text-white sm:text-[46px]">
            50% Cashback
          </span>
        </h1>

        {/* Text-only bonus line */}
        <div className="mx-auto mt-4 max-w-[520px] text-center">
          <p className="text-[19px] font-black uppercase leading-tight tracking-wide text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.9)] sm:text-[32px]">
            <span className="bg-gradient-to-b from-yellow-100 via-yellow-300 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(250,204,21,0.75)]">
              100% Free
            </span>

            <span className="mx-2 text-white/90">•</span>

            <span className="bg-gradient-to-b from-yellow-100 via-yellow-400 to-orange-600 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(255,170,0,0.9)]">
              Up to ₹6000
            </span>
          </p>

          <div className="mx-auto mt-2 h-[2px] w-[70%] bg-gradient-to-r from-transparent via-yellow-400 to-transparent shadow-[0_0_12px_rgba(250,204,21,0.8)]" />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#210000] to-transparent" />
    </section>
  );
}