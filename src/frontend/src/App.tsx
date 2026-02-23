import { useEffect, useRef } from 'react';
import Fireworks from './components/Fireworks';
import PersonalMessage from './components/PersonalMessage';
import WishesSection from './components/WishesSection';
import { Heart } from 'lucide-react';

function App() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' ? window.location.hostname : 'zainab-birthday';

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Fireworks Background */}
      <Fireworks />

      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/birthday-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-rose-900/40 via-pink-900/30 to-rose-950/50" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-4xl space-y-12">
          {/* Birthday Cake Image */}
          <div className="flex justify-center animate-bounce-slow">
            <img 
              src="/assets/generated/birthday-cake.dim_400x400.png" 
              alt="Birthday Cake"
              className="w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl"
            />
          </div>

          {/* Main Birthday Heading */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-script text-champagne animate-fade-in-up drop-shadow-glow">
              Happy Birthday
            </h1>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-script text-rose-gold animate-fade-in-up animation-delay-200 drop-shadow-glow-strong">
              Zainab
            </h2>
            <div className="flex justify-center gap-3 animate-fade-in-up animation-delay-400">
              <Heart className="w-8 h-8 md:w-12 md:h-12 text-romantic-pink fill-romantic-pink animate-pulse-heart" />
              <Heart className="w-10 h-10 md:w-16 md:h-16 text-rose-gold fill-rose-gold animate-pulse-heart animation-delay-200" />
              <Heart className="w-8 h-8 md:w-12 md:h-12 text-romantic-pink fill-romantic-pink animate-pulse-heart animation-delay-400" />
            </div>
          </div>

          {/* Personal Message Component */}
          <PersonalMessage />

          {/* Wishes Section Component */}
          <WishesSection />

          {/* Heart Border Decoration */}
          <div className="flex justify-center opacity-80 animate-fade-in">
            <img 
              src="/assets/generated/heart-border.dim_800x600.png" 
              alt="Heart Border"
              className="w-full max-w-2xl drop-shadow-xl"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-champagne/80 text-sm">
        <p className="flex items-center justify-center gap-2">
          <span>© {currentYear} Built with</span>
          <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink animate-pulse" />
          <span>using</span>
          <a 
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-gold hover:text-champagne transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
