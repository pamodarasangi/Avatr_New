import { useRef, useEffect, useState } from 'react'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'
import Reserve from '../Component/Home/Reserve'
import heroVideo from '../assets/home/hero.mp4'
import avatr11 from '../assets/Logo/Avatr11header2.png'
import usp1 from '../assets/home/UP1.mp4'
import usp2 from '../assets/home/UP2.mp4'
import usp3 from '../assets/home/UP3.mp4'
import usp4 from '../assets/home/UP4.mp4'
import sense1 from '../assets/home/01.jpg'
import sense2 from '../assets/home/02.jpg'
import sense3 from '../assets/home/03.jpg'
import sense4 from '../assets/home/04.jpg'

export default function Home() {
  const videoRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <main className="bg-white overflow-x-hidden">

      <Navbar />

      {/* ════════════════════════════════
          SECTION 1 — HERO VIDEO
      ════════════════════════════════ */}
      <section className="relative w-full h-screen overflow-hidden">

        <video
          ref={videoRef}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          onCanPlay={() => setLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 gap-4">
          <p className="text-white text-3xl sm:text-5xl md:text-8xl uppercase font-bold leading-tight">
            A Weekend With
          </p>
          <img
            src={avatr11}
            alt="AVATR 11"
            className="w-full max-w-[260px] sm:max-w-sm md:max-w-lg h-auto object-contain pt-5"
          />
        </div>

      </section>

      {/* ════════════════════════════════
          SECTION 2 — TITLE & PARAGRAPH
      ════════════════════════════════ */}
      <section className="w-full bg-white py-16 md:py-20 px-6 flex flex-col items-center text-center">

        <h2 className="text-black text-lg md:text-3xl font-bold tracking-[0.12em] uppercase leading-snug max-w-4xl mb-6">
          Not every car changes how you feel. <br /> This one changes how you think.
        </h2>

        <p className="text-black text-sm md:text-lg leading-relaxed max-w-5xl">
          Something you have to feel to understand. The AVATR 11 isn't experienced
          from the outside — it pulls you in.
          <br />
          This weekend, step into a world where intelligence meets instinct, and luxury
          moves at the speed of thought. Live with it. Drive it. Let it change your
          weekend and your perspective.
        </p>

      </section>

      {/* ════════════════════════════════
          SECTION 3 — 4 USP VIDEOS
      ════════════════════════════════ */}
      <section className="w-full bg-white pb-16 md:pb-24 px-4 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">

          {[
            { src: usp1, label: 'Where every journey begins in stillness.' },
            { src: usp2, label: 'Designed for those who move differently.' },
            { src: usp3, label: 'Future aesthetics. Present power.' },
            { src: usp4, label: 'Intelligence at your fingertips.' },
          ].map(({ src, label }, i) => (
            <div key={i} className="flex flex-col items-center gap-2 md:gap-3">
              <div className="w-full aspect-square overflow-hidden bg-black">
                <video
                  src={src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-black text-[10px] md:text-sm tracking-widest uppercase text-center pt-2 md:pt-4 leading-relaxed">
                {label}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* ════════════════════════════════
          SECTION 4 — FIVE SENSES
      ════════════════════════════════ */}
      <section className="w-full bg-black py-12 md:py-16 px-4 md:px-12">

        {/* Heading */}
        <div className="flex items-center justify-center mb-8 md:mb-10">
          <h2 className="text-white text-xl sm:text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase text-center leading-tight">
            Five Senses. One Weekend. <br /> Zero Compromise.
          </h2>
        </div>

        {/* 4 Images Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[sense1, sense2, sense3, sense4].map((src, i) => (
            <div key={i} className="w-full aspect-[3/4] overflow-hidden">
              <img
                src={src}
                alt={`Sense ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

      </section>

      <Reserve />

      <Footer />

    </main>
  )
}