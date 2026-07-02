"use client";

import { useEffect, useState } from "react";

const reviews = [
  {
    name: "Aditya Kapoor",
    avatar: "/images/user1.webp",
    game: "Chicken Road 2",
    win: "₹1 Crore",
    text: "One of the many reasons I trust platform is that I can receive my winnings safely and instantly after the game ends. I also play with my family, and they have won prizes as well.",
  },
  {
    name: "Rohan Mehta",
    avatar: "/images/user2.webp",
    game: "Chicken Road",
    win: "₹1 Crore",
    text: "It is my lucky charm! The designed slots and instant payouts make every spin feel like Diwali fireworks.",
  },
  {
    name: "Arjun Sharma",
    avatar: "/images/user3.webp",
    game: "Chicky Run",
    win: "₹75 Lakh",
    text: "The game design is smooth and very fun to play. I like the fast loading, bright graphics, and simple mobile-friendly layout.",
  },
  {
    name: "Vikram Singh",
    avatar: "/images/user4.webp",
    game: "Chicken Road 2",
    win: "₹50 Lakh",
    text: "I enjoy the colorful game style and the clean buttons. Everything feels easy to understand and works well on my phone.",
  },
  {
    name: "Naveen Kumar",
    avatar: "/images/user5.webp",
    game: "Chicky Run",
    win: "₹25 Lakh",
    text: "The chicken theme is very attractive. The bonus section and game cards look premium and make the page feel exciting.",
  },
  {
    name: "Sanjay Verma",
    avatar: "/images/user6.webp",
    game: "Chicken Road",
    win: "₹80 Lakh",
    text: "The page looks professional and the red-gold theme is very eye-catching. I like how quickly the sections load.",
  },
  {
    name: "Rahul Nair",
    avatar: "/images/user7.webp",
    game: "Chicken Road 2",
    win: "₹60 Lakh",
    text: "The mobile experience is excellent. The banners, reviews, and partner logos all look clean and easy to view.",
  },
  {
    name: "Karan Malhotra",
    avatar: "/images/user8.webp",
    game: "Chicky Run",
    win: "₹90 Lakh",
    text: "This design feels like a real gaming promotion page. The colors, images, and review cards look very attractive.",
  },
  {
    name: "Manish Patel",
    avatar: "/images/user9.webp",
    game: "Chicken Road",
    win: "₹40 Lakh",
    text: "I like the simple layout and big visuals. The download button and game preview sections are clear and user friendly.",
  },
  {
    name: "Deepak Rao",
    avatar: "/images/user10.webp",
    game: "Chicken Road 2",
    win: "₹1 Crore",
    text: "The landing page looks exciting and modern. The review section feels trustworthy and matches the overall gaming style.",
  },
];

function getCurrentTime() {
   const time = new Date();

  // show time 1 hour before current time
  time.setHours(time.getHours() - 1);

  return time.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function getRandomTwoReviews() {
  const shuffled = [...reviews].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2);
}

export default function ReviewsSection() {
  const [visibleReviews, setVisibleReviews] = useState(reviews.slice(0, 2));
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    setLastUpdated(getCurrentTime());
    const interval = setInterval(() => {
      setVisibleReviews(getRandomTwoReviews());
      setLastUpdated(getCurrentTime());
    }, 300000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-gradient-to-b from-[#350000] via-[#210000] to-[#120000] px-4 py-10">
      <h2 className="text-center text-[36px] font-black leading-none">
        <span className="bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-700 bg-clip-text text-transparent drop-shadow-[0_4px_0_rgba(0,0,0,0.85)]">
          Reviews&Rating
        </span>
      </h2>

      <p className="mt-3 text-center text-xs font-bold uppercase tracking-[0.25em] text-yellow-300/80">
          Last updated today {lastUpdated && `at ${lastUpdated}`}
      </p>

      <div className="mt-12 space-y-12">
        {visibleReviews.map((review) => (
          <div key={`${review.name}-${review.game}`} className="relative animate-fadeIn">
            <article className="relative overflow-hidden rounded-[14px] border-[2px] border-[#f8d7a0] bg-[#180000] shadow-[0_0_22px_rgba(255,0,0,0.18)]">
              <div className="relative h-[78px] border-b border-[#d49b45]/70 bg-gradient-to-b from-[#9e1821] via-[#760811] to-[#3a0005]">
                <h3 className="absolute left-[118px] top-1/2 -translate-y-1/2 text-[20px] font-black leading-tight text-yellow-100 drop-shadow-[0_3px_0_rgba(0,0,0,0.9)] sm:left-[142px] sm:text-[25px]">
  {review.name}
</h3>
              </div>

              <div className="grid grid-cols-[1fr_auto] items-center border-b border-[#d49b45]/60 bg-black px-7 py-4">
                <p className="text-[15px] font-black text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.8)]  sm:text-[22px]">
                  {review.game}
                </p>

                <p className="whitespace-nowrap text-[12px] font-black uppercase text-white  sm:text-[18px]">
                  <span className="text-yellow-300">{review.win}</span>{" "}
                  <span className="tracking-wide">Winnings</span>
                </p>
              </div>

              <div className="bg-gradient-to-b from-[#2a0004] to-[#160000] px-7 py-6">
                <p className="text-[19px] leading-[1.45] text-white/90">
                  {review.text}
                </p>
              </div>
            </article>

            <div className="absolute -top-[28px] left-5 z-20 h-[90px] w-[90px] rounded-full border-[4px] border-yellow-300 bg-black p-[4px] shadow-[0_0_18px_rgba(255,221,0,0.65)] sm:-top-[34px] sm:left-6 sm:h-[104px] sm:w-[104px]">
  <img
    src={review.avatar}
    alt={review.name}
    className="h-full w-full rounded-full object-cover"
  />
</div>
          </div>
        ))}
      </div>
    </section>
  );
}