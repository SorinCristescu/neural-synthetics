export default function LogoMarquee() {
  return (
    <section className="w-full z-20 pb-8">
      <div className="flex flex-col lg:flex-row overflow-hidden opacity-50 w-full pt-6 gap-x-6 gap-y-6 items-center justify-between">
        {/* Infinite Marquee Section */}
        <div className="flex-1 overflow-hidden mask-gradient-fade w-full relative">
          <div className="flex animate-marquee hover:[animation-play-state:paused] w-max gap-x-32 gap-y-16 items-center">
            {/* Original Set - Placeholder logos (you can replace with actual logos) */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-[124px] h-[28px] bg-white/10 rounded monotone-logo"
                aria-label={`Partner logo ${i}`}
              />
            ))}
            {/* Duplicated Set for seamless loop */}
            {[1, 2, 3, 4].map((i) => (
              <div
                key={`dup-${i}`}
                className="w-[124px] h-[28px] bg-white/10 rounded monotone-logo"
                aria-label={`Partner logo ${i}`}
              />
            ))}
          </div>
        </div>

        {/* Trusted By Label */}
        <div className="flex items-center gap-3 text-white/30 text-xs font-mono shrink-0 relative z-10 bg-[#030303] pl-4 lg:bg-transparent lg:pl-0">
          {/* Optional label */}
        </div>
      </div>
    </section>
  )
}
