export default function RatingFooter() {
  return (
    <footer className="bg-[#130000] px-4 pb-8 pt-2">
      <div className="rounded-xl border border-red-700/60 bg-gradient-to-r from-[#530000] to-black p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-black text-yellow-300">App Rating</p>

          <div className="flex items-center gap-2">
            <span className="text-yellow-300">★★★★★</span>
            <span className="text-xl font-black text-white">4.7</span>
          </div>

          <p className="text-xs text-white/70">2,750,143 ratings</p>
        </div>
      </div>

      <p className="mt-5 text-center text-xs leading-relaxed text-white/45">
        © 2026 iGameChickyRun. Entertainment landing page design. Play
        responsibly and follow your local rules.
      </p>
    </footer>
  );
}