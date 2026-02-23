import { Heart, Sparkles, Star } from 'lucide-react';

const WishesSection = () => {
  const wishes = [
    {
      icon: Heart,
      title: "Endless Love & Joy",
      text: "May your life be filled with boundless love, endless joy, and countless moments of happiness. You deserve all the beautiful things this world has to offer."
    },
    {
      icon: Sparkles,
      title: "Dreams Come True",
      text: "May all your dreams and aspirations come true this year. May you achieve everything your heart desires and find success in all your endeavors."
    },
    {
      icon: Star,
      title: "Blessings & Prayers",
      text: "May Allah bless you with good health, prosperity, and peace. May your days be bright, your heart be light, and your smile never fade."
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in-up animation-delay-800">
      {/* Section Title */}
      <div className="text-center space-y-4">
        <h3 className="text-3xl md:text-5xl font-script text-champagne drop-shadow-glow">
          Best Wishes & Prayers
        </h3>
        <div className="flex justify-center gap-2">
          <Sparkles className="w-6 h-6 text-rose-gold animate-pulse" />
          <Sparkles className="w-6 h-6 text-romantic-pink animate-pulse animation-delay-200" />
          <Sparkles className="w-6 h-6 text-rose-gold animate-pulse animation-delay-400" />
        </div>
      </div>

      {/* Wishes Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {wishes.map((wish, index) => {
          const Icon = wish.icon;
          return (
            <div
              key={index}
              className="group relative animate-fade-in-up"
              style={{ animationDelay: `${1000 + index * 200}ms` }}
            >
              {/* Card glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-gold/20 to-romantic-pink/20 blur-lg rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Card content */}
              <div className="relative bg-gradient-to-br from-rose-900/50 via-pink-900/40 to-rose-950/50 backdrop-blur-sm rounded-2xl p-6 border border-rose-gold/30 shadow-xl hover:border-rose-gold/60 transition-all duration-300 hover:scale-105 h-full">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="p-4 bg-rose-gold/20 rounded-full">
                    <Icon className="w-8 h-8 text-rose-gold" />
                  </div>
                  <h4 className="text-xl md:text-2xl font-elegant text-champagne">
                    {wish.title}
                  </h4>
                  <p className="text-sm md:text-base text-champagne/90 leading-relaxed">
                    {wish.text}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Closing Message */}
      <div className="text-center space-y-4 pt-8 animate-fade-in-up animation-delay-1400">
        <p className="text-xl md:text-3xl font-elegant text-rose-gold drop-shadow-glow">
          You are truly special and loved beyond measure
        </p>
        <div className="flex justify-center gap-3">
          <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-pulse-heart" />
          <Heart className="w-8 h-8 text-rose-gold fill-rose-gold animate-pulse-heart animation-delay-200" />
          <Heart className="w-6 h-6 text-romantic-pink fill-romantic-pink animate-pulse-heart animation-delay-400" />
        </div>
      </div>
    </div>
  );
};

export default WishesSection;
