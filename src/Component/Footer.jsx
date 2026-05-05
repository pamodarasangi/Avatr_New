import evolutionLogo from '../assets/Home/EvolutionAuto.png'
import sinoLankaLogo from '../assets/Home/30Years.jpg'
import yearsLogo from '../assets/Home/30Years.jpg'

export default function Footer() {
  return (
    <footer className="w-full bg-black py-6 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">

      {/* Left — Contact */}
      <p className="text-white text-sm md:text-base font-light tracking-wide text-center md:text-left">
        Speak to an Avatr concierge —{' '}
        
         <a href="tel:0744112132"
          className="font-bold hover:text-white/70 transition-colors duration-200"
        >
          0744 112 132
        </a>
      </p>

      {/* Right — Logos */}
      <div className="flex items-center gap-4">
        <img src={evolutionLogo} alt="Evolution Auto" className="h-7 md:h-10 w-auto object-contain" />
        <div className="w-px h-8 bg-white/20" />
        <img src={sinoLankaLogo} alt="Sino Lanka" className="h-5 md:h-8 w-auto object-contain" />
        <img src={yearsLogo} alt="30 Years" className="h-5 md:h-8 w-auto object-contain" />
      </div>

    </footer>
  )
}