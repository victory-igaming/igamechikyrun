"use client";

import { useState, useEffect } from 'react';

const partners = [
  {
    name: "JILI",
    image: "/images/jili.webp",
  },
  {
    name: "PG",
    image: "/images/pg.webp",
  },
  {
    name: "JDB",
    image: "/images/jdb.webp",
  },
  {
    name: "M",
    image: "/images/m.webp",
  },
];

export default function TrustPartners() {

  const [links, setLinks] = useState({ apkUrl: "#", gameUrl: "#" });
  useEffect(() => {
    // This fetches the data from the API route you just created
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => setLinks(data))
      .catch((err) => console.error("Failed to load links:", err));
  }, []);

  return (
    <section className="bg-[#210000] px-4 py-8">
      <div className="flex items-center justify-center gap-2">
        <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-yellow-500" />

        <div className="rounded-md border border-yellow-300 bg-gradient-to-b from-red-800 to-red-950 px-5 py-2 shadow-[0_0_18px_rgba(255,193,7,0.25)]">
          <p className="text-sm font-black uppercase tracking-widest text-white">
            Trustworthy Partner
          </p>
        </div>

        <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-yellow-500" />
      </div>

      <div className="mt-6 flex items-center justify-center gap-5 rounded-xl border border-yellow-300/10 bg-black/30 px-4 py-4">
        {partners.map((partner) => (
          <a
            key={partner.name}
            href={links.gameUrl}
            className="group flex h-12 w-20 items-center justify-center transition hover:scale-110"
            aria-label={partner.name}
          >
            <img
              src={partner.image}
              alt={partner.name}
              className="max-h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,193,7,0.25)] transition duration-300 group-hover:drop-shadow-[0_0_16px_rgba(255,193,7,0.6)]"
            />
          </a>
        ))}
      </div>
    </section>
  );
}