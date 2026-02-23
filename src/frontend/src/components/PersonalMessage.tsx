import { Heart } from 'lucide-react';

const PersonalMessage = () => {
  return (
    <div className="relative animate-fade-in-up animation-delay-600">
      {/* Decorative border container */}
      <div className="relative mx-auto max-w-3xl">
        {/* Outer glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-rose-gold/20 via-romantic-pink/20 to-rose-gold/20 blur-xl rounded-3xl" />
        
        {/* Main message card */}
        <div className="relative bg-gradient-to-br from-rose-900/60 via-pink-900/50 to-rose-950/60 backdrop-blur-md rounded-3xl p-8 md:p-12 border-2 border-rose-gold/40 shadow-2xl">
          {/* Corner decorations */}
          <div className="absolute top-4 left-4">
            <Heart className="w-6 h-6 text-rose-gold fill-rose-gold opacity-60" />
          </div>
          <div className="absolute top-4 right-4">
            <Heart className="w-6 h-6 text-rose-gold fill-rose-gold opacity-60" />
          </div>
          <div className="absolute bottom-4 left-4">
            <Heart className="w-6 h-6 text-rose-gold fill-rose-gold opacity-60" />
          </div>
          <div className="absolute bottom-4 right-4">
            <Heart className="w-6 h-6 text-rose-gold fill-rose-gold opacity-60" />
          </div>

          {/* Message content */}
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <Heart className="w-12 h-12 md:w-16 md:h-16 text-romantic-pink fill-romantic-pink animate-pulse-heart" />
            </div>
            
            <p className="text-2xl md:text-4xl lg:text-5xl font-urdu text-champagne leading-relaxed drop-shadow-glow tracking-wide">
              Tum Abdullah ki Jan ho
            </p>
            
            <p className="text-2xl md:text-4xl lg:text-5xl font-urdu text-rose-gold leading-relaxed drop-shadow-glow tracking-wide">
              kabi Bhool ni skta tumha
            </p>

            <div className="flex justify-center gap-2 pt-4">
              <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink animate-pulse" />
              <Heart className="w-5 h-5 text-rose-gold fill-rose-gold animate-pulse animation-delay-200" />
              <Heart className="w-5 h-5 text-romantic-pink fill-romantic-pink animate-pulse animation-delay-400" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalMessage;
