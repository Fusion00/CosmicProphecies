import React from 'react'
import Link from 'next/link'
import ZodiacMarquee from './components/ZodiacMarquee'
import PictureSlider from './components/PictureSlider'

const Home = () => {
  const zodiacItems = [
    { id: 'aries', src: '/zodiac/aeries.svg', alt: 'Aries' },
    { id: 'taurus', src: '/zodiac/TaurusDrawing4.svg', alt: 'Taurus' },
    { id: 'gemini', src: '/zodiac/GeminiDrawing4.svg', alt: 'Gemini' },
    { id: 'cancer', src: '/zodiac/cancer.svg', alt: 'Cancer' },
    { id: 'leo', src: '/zodiac/LeoDrawing4.svg', alt: 'Leo' },
    { id: 'virgo', src: '/zodiac/VirgoDrawing4.svg', alt: 'Virgo' },
    { id: 'libra', src: '/zodiac/libra.svg', alt: 'Libra' },
    { id: 'scorpio', src: '/zodiac/Scorpio.svg', alt: 'Scorpio' },
    { id: 'sagittarius', src: '/zodiac/SagittariusDrawing4.svg', alt: 'Sagittarius' },
    { id: 'capricorn', src: '/zodiac/CapricornDrawing4.svg', alt: 'Capricorn' },
    { id: 'aquarius', src: '/zodiac/AquariusDrawing4.svg', alt: 'Aquarius' },
    { id: 'pisces', src: '/zodiac/pisces.svg', alt: 'Pisces' },
  ];

  const sliderImages = [
    { id: 'ad1', src: '/ads/ad1.webp', alt: 'Advertisement 1' },
    { id: 'ad2', src: '/ads/ad2.png', alt: 'Advertisement 2' },
    { id: 'ad3', src: '/ads/ad3.webp', alt: 'Advertisement 3' },
  ];

  return (
    <div className=''>
      <div className="min-h-[37.5rem] w-full relative overflow-hidden text-white bg-black flex flex-col" suppressHydrationWarning>
        <video 
          className="absolute top-0 left-0 w-full h-full object-cover z-0" 
          autoPlay 
          loop 
          muted
          suppressHydrationWarning
        >
          <source src='/space.mp4' type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Content area - mobile: zodiac behind text | desktop: text left, zodiac right */}
        <div className="relative flex-1 flex flex-col mob:flex-row justify-center items-center px-4 py-8 mob:py-12 mob:gap-12 mob:px-8">
          {/* Zodiac - behind text on mobile only */}
          <div className="absolute inset-0 flex justify-center items-center z-0 pointer-events-none mob:hidden">
            <img 
              src='Zodiac.png' 
              className='h-56 mob-md:h-72 w-56 mob-md:w-72 animate-rotate-slow blur-sm opacity-60' 
              alt="Zodiac"
            />
          </div>

          {/* Text - centered on mobile, left side on desktop */}
          <div className='relative z-10 flex flex-col items-center text-center mob:items-start mob:text-left max-w-[32.5rem]'>
            <h1 className='text-xl mob-md:text-2xl mob:text-3xl font-felix mb-4 mob:mb-6'>
              The Journey of Self Discovery
            </h1>
            <p className='text-sm mob-md:text-base mob:text-lg leading-relaxed'>
              The world is a symphony of rhythm and frequency, intricately
              connected by stars, celestial bodies, planets, land, people, and
              time. We are part of this cosmic harmony, each of us vibrating with
              the energies around us. The stars and planets shape our destiny,
              while the land grounds us and time weaves our experiences. People,
              interconnected and interdependent, create the tapestry of our shared
              reality.
            </p>
          </div>

          {/* Zodiac - on right on desktop only */}
          <div className="hidden mob:flex flex-shrink-0 z-10">
            <img 
              src='Zodiac.png' 
              className='h-72 w-72 lg:h-[22rem] lg:w-[22rem] animate-rotate-slow blur-none' 
              alt="Zodiac"
            />
          </div>
        </div>

        {/* Book a Session button - bottom on mobile only (hidden on desktop) */}
        <div className="relative z-10 w-full px-4 pb-6 pt-4 flex justify-center mob:hidden">
          <Link 
            href="/book-session"
            className="w-full max-w-md mob:max-w-none mob:w-auto px-8 py-3 bg-[#D0D803] hover:bg-[#F6FF07] text-black font-consolas text-center text-base mob:text-lg rounded-full font-semibold transition-colors inline-block"
          >
            Book a Session
          </Link>
        </div>
      </div>




      {/* ---- Next scroll section ---- */}
      <section className="bg-white py-10 mob:py-14">
        <div className="mx-auto max-w-7xl px-4">
          {/* Title pill with lines (desktop) */}
          <div className="flex items-center gap-6 mb-10">
            <div className="hidden mob:block h-px flex-1 bg-black/40" />
            <div className="w-full mob:w-auto rounded-full bg-black bg-[url('/spacefooter.jpg')] bg-cover bg-center px-6 py-3 text-center">
              <span className="font-felix text-sm mob:text-base text-[#D0D803]">
                Know your prophecies by your zodiac sign
              </span>
            </div>
            <div className="hidden mob:block h-px flex-1 bg-black/40" />
          </div>

          {/* Edge half-circles with star rings (desktop only) */}
          <div className="relative overflow-hidden">
            {/* Left half circle */}
            <div className="hidden mob:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2">
              <div className="relative h-44 w-44 animate-rotate-slow">
                <div className="absolute inset-0 rounded-full bg-black" />
                {Array.from({ length: 24 }).map((_, i) => (
                  <div
                    key={`l-star-${i}`}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `rotate(${i * 15}deg) translate(105px) rotate(-${i * 15}deg) translate(-50%, -50%)`,
                    }}
                  >
                    <img src="/star.svg" alt="" className="h-4 w-4" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right half circle */}
            <div className="hidden mob:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2">
              <div className="relative h-44 w-44 animate-rotate-slow">
                <div className="absolute inset-0 rounded-full bg-black" />
                {Array.from({ length: 24 }).map((_, i) => (
                  <div
                    key={`r-star-${i}`}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `rotate(${i * 15}deg) translate(105px) rotate(-${i * 15}deg) translate(-50%, -50%)`,
                    }}
                  >
                    <img src="/star.svg" alt="" className="h-4 w-4" />
                  </div>
                ))}
              </div>
            </div>

          {/* Mobile: static grid */}
          <div className="grid grid-cols-4 gap-6 justify-items-center mob:hidden mb-12">
            {zodiacItems.map((z) => (
              <div
                key={z.id}
                className="h-16 w-16 rounded-full bg-[#D0D803] flex items-center justify-center"
              >
                <img src={z.src} alt={z.alt} className="h-10 w-10" />
              </div>
            ))}
          </div>

          {/* Desktop: auto sliding marquee */}
          <ZodiacMarquee
            items={zodiacItems}
            className="hidden mob:block mb-32"
          />

          {/* Text + rotating circles */}
          <div className="relative flex justify-center items-center min-h-72 mob:min-h-96">
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
              <div className="relative">
                <div className="h-56 w-56 mob:h-80 mob:w-80 rounded-full bg-[#D0D803]/15 animate-rotate-slow" />
                <div className="absolute inset-0 -m-6 rounded-full border-8 border-dotted border-[#D0D803]/35 animate-rotate-slow" />
              </div>
            </div>

            <div className="relative z-10 max-w-3xl text-center text-black px-4">
              <p className="text-sm mob:text-base font-times leading-relaxed">
                Your Ascendant, or rising sign, reveals the true essence of who you
                are. It reflects your outer personality, how the world sees you,
                and your natural approach to life. The planets in your Ascendant
                influence your major life growth and opportunities, shaping your
                destiny in unique and profound ways. Dive deeper into your chart
                to uncover your true potential and path to success!
              </p>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ---- Section 3: Picture Slider ---- */}
      <section className="bg-black py-8 mob:py-12">
        <div className="w-full px-4 mob:px-8">
          <PictureSlider images={sliderImages} />
        </div>
      </section>

      {/* ---- Section 4: Service Cards ---- */}
      <section className="bg-gradient-to-r from-[#FF6B4A] to-[#FF5722] py-12 mob:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 mob:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Service Card 1 */}
            <div className="group rounded-2xl bg-white p-6 text-center transition-transform duration-300 hover:scale-110 cursor-pointer shadow-lg">
              <div className="mb-4 flex justify-center">
                <img src="/servlogo/service1.svg" alt="Service 1" className="h-16 w-16" />
              </div>
              <h3 className="text-black font-felix text-lg mb-3">Service One</h3>
              <button className="text-[#FF5722] hover:text-[#FF6B4A] font-semibold text-sm transition">
                See more →
              </button>
            </div>

            {/* Service Card 2 */}
            <div className="group rounded-2xl bg-black p-6 text-center transition-transform duration-300 hover:scale-110 cursor-pointer shadow-lg">
              <div className="mb-4 flex justify-center">
                <img src="/servlogo/service2.svg" alt="Service 2" className="h-16 w-16" />
              </div>
              <h3 className="text-white font-felix text-lg mb-3">Service Two</h3>
              <button className="text-[#D0D803] hover:text-[#F6FF07] font-semibold text-sm transition">
                See more →
              </button>
            </div>

            {/* Service Card 3 */}
            <div className="group rounded-2xl bg-white p-6 text-center transition-transform duration-300 hover:scale-110 cursor-pointer shadow-lg">
              <div className="mb-4 flex justify-center">
                <img src="/servlogo/service3.svg" alt="Service 3" className="h-16 w-16" />
              </div>
              <h3 className="text-black font-felix text-lg mb-3">Service Three</h3>
              <button className="text-[#FF5722] hover:text-[#FF6B4A] font-semibold text-sm transition">
                See more →
              </button>
            </div>

            {/* Service Card 4 */}
            <div className="group rounded-2xl bg-black p-6 text-center transition-transform duration-300 hover:scale-110 cursor-pointer shadow-lg">
              <div className="mb-4 flex justify-center">
                <img src="/servlogo/service4.svg" alt="Service 4" className="h-16 w-16" />
              </div>
              <h3 className="text-white font-felix text-lg mb-3">Service Four</h3>
              <button className="text-[#D0D803] hover:text-[#F6FF07] font-semibold text-sm transition">
                See more →
              </button>
            </div>

            {/* Service Card 5 */}
            <div className="group rounded-2xl bg-white p-6 text-center transition-transform duration-300 hover:scale-110 cursor-pointer shadow-lg">
              <div className="mb-4 flex justify-center">
                <img src="/servlogo/service5.svg" alt="Service 5" className="h-16 w-16" />
              </div>
              <h3 className="text-black font-felix text-lg mb-3">Service Five</h3>
              <button className="text-[#FF5722] hover:text-[#FF6B4A] font-semibold text-sm transition">
                See more →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
};

export default Home; 
