

import { useState } from 'react'
import { ChevronDown, Star } from 'lucide-react'

export default function Hero() {
  const [isBubbleOpen, setIsBubbleOpen] = useState(false)
  const [isSpinning, setIsSpinning] = useState(false)

  const handleStarClick = () => {
    // Toggle the bubble
    setIsBubbleOpen(!isBubbleOpen)
    
    // Trigger the spin animation
    setIsSpinning(true)
    setTimeout(() => setIsSpinning(false), 600) // Reset after 600ms
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-36">
      
      {/* Decorative  Tape (Top Left) */}
      <div className="absolute top-24 left-10 md:left-32 w-32 h-10 bg-sky-200/50 -rotate-12 shadow-sm border border-sky-300/30 backdrop-blur-sm z-20"></div>
      
      {/* Second  Tape (Bottom Right) */}
      <div className="absolute bottom-32 right-10 md:right-32 w-24 h-8 bg-emerald-200/50 rotate-12 shadow-sm border border-emerald-300/30 backdrop-blur-sm z-20"></div>

      {/* Decorative static stars */}
      <Star className="absolute top-1/4 left-1/4 text-yellow-300 w-8 h-8 rotate-12 opacity-60" fill="currentColor" />
      <Star className="absolute bottom-1/3 right-1/4 text-rose-300 w-6 h-6 -rotate-12 opacity-60" fill="currentColor" />

      <div className="max-w-3xl w-full text-center relative z-10 flex flex-col items-center">
        
        {/* The Title Card */}
        <div className="relative mb-12 rotate-1 hover:rotate-0 transition-transform duration-300">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-yellow-100/60 -rotate-3 shadow-sm border border-yellow-200/50 backdrop-blur-sm z-20"></div>
          
          <div className="bg-white px-12 py-8 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.15)] border border-stone-200">
            <h1 className="text-6xl md:text-8xl font-serif text-stone-900 relative inline-block">
              Portfolio
              <svg className="absolute -bottom-4 left-0 w-full h-4 text-rose-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </h1>
            <p className="text-sm font-mono text-stone-400 uppercase tracking-widest mt-6">
              Krisztina Molnar
            </p>
          </div>
        </div>
        
        {/* The Interactive Star Section */}
        <div className="relative flex flex-col items-center mb-16 h-48">
          



          {/* Speech Bubble */}
         
          <div className={`absolute -top-14 bg-stone-800 text-stone-100 px-6 py-3 rounded-2xl shadow-lg font-serif text-base md:text-lg transition-all duration-300 z-30 whitespace-nowrap ${isBubbleOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95 pointer-events-none'}`}>
            Welcome to my page! ✨
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-stone-800 rotate-45"></div>
          </div>


          {/* The Spinning Star Button */}
          <button 
            onClick={handleStarClick}
            className={`mt-12 group relative p-4 rounded-full transition-all duration-300 ${isSpinning ? 'animate-[spin_0.6s_ease-in-out]' : ''}`}
            aria-label="Click the star"
          >
            {/* Glow effect behind the star */}
            <div className="absolute inset-0 bg-yellow-300 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
            
            {/* The Star Icon */}
            <Star 
              size={64} 
              className={`text-yellow-400 transition-all duration-300 drop-shadow-md ${isBubbleOpen ? 'fill-yellow-400 rotate-12 scale-110' : 'fill-transparent group-hover:scale-110'}`} 
            />
          </button>
        </div>

        {/* Handwritten Note & Doodle Arrow */}
        <div className="flex justify-center items-center gap-2 mb-12 text-stone-500 font-serif italic -rotate-2">
          <span className="text-lg md:text-xl">Scroll down to learn about me</span>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-45 mt-4">
            <path d="M7 13c4-2 8-2 12 0" />
            <path d="M13 17c2-1.5 4.5-2.5 7-2.5" />
            <path d="M13 17c2 1.5 4.5 2.5 7 2.5" />
          </svg>
        </div>

        {/* Scroll Down Arrow */}
        <a 
          href="#about" 
          className="inline-flex items-center justify-center p-4 rounded-full bg-white shadow-sm hover:shadow-md text-stone-600 transition-all duration-300 animate-bounce border border-stone-200"
          aria-label="Scroll down"
        >
          <ChevronDown size={20} />
        </a>

      </div>
    </section>
  )
}
