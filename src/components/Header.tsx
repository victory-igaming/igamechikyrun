

"use client";

import { useState, useEffect } from 'react';

export default function Header() {

  const [links, setLinks] = useState({ apkUrl: "#", gameUrl: "#" });
  useEffect(() => {
    // This fetches the data from the API route you just created
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => setLinks(data))
      .catch((err) => console.error("Failed to load links:", err));
  }, []);

  return (
    <header className="sticky top-0 z-50 h-[100px] border-b border-red-500/30 bg-[#180000]/95 backdrop-blur">
      <div className="relative flex h-full items-center justify-between overflow-hidden px-3">
        {/* red gaming background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ff1b1b55,transparent_45%),linear-gradient(90deg,#120000_0%,#4a0000_45%,#150000_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,transparent_42%,rgba(255,255,255,0.18)_43%,transparent_44%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

        {/* logo */}
        <a
          href={links.gameUrl}
          className="relative z-10 flex h-full w-[115px] items-center justify-start"
        >
          <img
            src="/images/logo1.webp"
            alt="INDNO1"
            className="h-[75px] w-auto object-contain drop-shadow-[0_0_14px_rgba(255,193,7,0.45)]"
          />
        </a>

        {/* download button */}
        <a
          href={links.apkUrl}
          className="relative z-10 flex h-[50px] max-w-[280px] flex-1 items-center justify-center rounded-xl border border-yellow-300 bg-gradient-to-b from-yellow-300 via-orange-400 to-orange-600 px-3 text-center text-[20px] font-black uppercase tracking-wide text-[#3b1100] shadow-[inset_0_2px_0_rgba(255,255,255,0.55),0_0_22px_rgba(255,191,0,0.55)] transition hover:scale-[1.02] active:scale-95 sm:h-[60px] sm:max-w-[350px] sm:rounded-2xl sm:px-5 sm:text-[30px]"
        >
          Download Now
        </a>
      </div>
    </header>
  );
}