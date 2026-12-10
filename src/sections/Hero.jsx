import { profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-babyblue"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src={`${import.meta.env.BASE_URL}videos/hero-cat-loop.mp4`}
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-ink/10" />

     <div className="absolute bottom-8 left-6 md:bottom-12 md:left-16 z-10">
        <div className="flex items-center gap-5 md:gap-7
                        bg-ivory/60 backdrop-blur-xl
                        border border-white/40 rounded-card
                        px-6 py-7 md:px-8 md:py-9
                        shadow-lg w-[calc(100vw-3rem)] max-w-[460px]">

          {/* Profile Image */}
          <img
            src={`${import.meta.env.BASE_URL}images/profile.jpeg`}
            alt={`${profile.name} - Profile`}
            className="w-24 h-28 md:w-32 md:h-36
                      object-cover rounded-xl shrink-0"
          />

          {/* Profile Details */}
          <div className="min-w-0">
            <h1 className="text-2xl md:text-4xl font-display font-semibold text-ink">
              {profile.name}
            </h1>

            <p className="mt-2 text-sm md:text-base font-body text-ink-soft leading-relaxed">
              {profile.role} — {profile.tagline}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
