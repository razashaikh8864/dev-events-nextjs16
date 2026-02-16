"use client";

import Image from "next/image";

const ExploreBtn = () => {
  const handleClick = () => {
    document.getElementById("events")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mx-auto mt-7 flex items-center gap-3 rounded-full
                 border border-white/10 bg-white/5 px-6 py-3
                 text-sm text-white/80 backdrop-blur-md
                 hover:bg-white/10 transition"
    >
      Explore Events
      <Image
        src="/icons/arrow-down.svg"
        alt="Scroll down"
        width={18}
        height={18}
      />
    </button>
  );
};

export default ExploreBtn;
