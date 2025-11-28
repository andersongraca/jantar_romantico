import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Music, Play, Pause, Volume2, VolumeX, Heart, ChevronLeft, ChevronRight } from "lucide-react";

export default function Home() {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [selectedEntertainment, setSelectedEntertainment] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showKissAnimation, setShowKissAnimation] = useState(false);
  const [dramaAudioPlaying, setDramaAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const dramaAudioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (audioPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [audioPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = audioMuted;
    }
  }, [audioMuted]);

  useEffect(() => {
    if (showKissAnimation && dramaAudioRef.current) {
      setDramaAudioPlaying(true);
      dramaAudioRef.current.play();
    }
  }, [showKissAnimation]);

  const photos = [
    "/casal-1.jpg",
    "/casal-2.jpg",
  ];

  const menuItems = [
    {
      title: "Panquecas de Frango",
      description: "Deliciosas panquecas macias com frango desfiado e molho especial",
      emoji: "🥞",
    },
    {
      title: "Risoto de Camarão",
      description: "Risoto cremoso com camarões frescos",
      emoji: "🍤",
    },
    {
      title: "Chocolate",
      description: "Sobremesa irresistível de chocolate",
      emoji: "🍫",
    },
    {
      title: "Suco de Morango",
      description: "Bebida refrescante e natural de morango fresco",
      emoji: "🍓",
    },
    {
      title: "Suco de Uva",
      description: "Suco natural e delicioso de uva",
      emoji: "🍇",
    },
  ];

  const entertainmentOptions = [
    {
      id: "dorama",
      title: "Dorama",
      description: "Série coreana envolvente",
      icon: "/icon-drama.png",
    },
    {
      id: "natal",
      title: "Filmes de Natal",
      description: "Clássicos natalinos aconchegantes",
      emoji: "🎄",
    },
  ];

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleEntertainmentSelect = (id: string) => {
    setSelectedEntertainment(id);
    setShowKissAnimation(true);
    setTimeout(() => {
      setShowKissAnimation(false);
      setDramaAudioPlaying(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-rose-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200/15 to-rose-200/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-amber-200/15 to-rose-200/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-amber-100/10 to-amber-200/10 rounded-full blur-3xl" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
      </div>

      {/* Audio elements */}
      <audio ref={audioRef} src="/musica-fundo.mp3" loop />
      <audio ref={dramaAudioRef} src="/musica-fundo.mp3" />

      {/* Kiss Animation Modal */}
      {showKissAnimation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="text-center space-y-8 animate-fade-in">
            <img src="/icon-drama-hand-heart.png" alt="Dorama" className="w-32 h-32 mx-auto animate-bounce" />
            <p className="text-4xl font-bold text-white animate-pulse">
              Que noite mágica! 💚✨
            </p>
          </div>
        </div>
      )}

      {/* Header with music controls */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/40 border-b border-amber-200/30 shadow-lg">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Music className="w-6 h-6 text-amber-700" />
            <span className="text-sm font-semibold text-amber-900">Jorge & Mateus - Logo Eu</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setAudioPlaying(!audioPlaying)}
              className="text-amber-700 hover:bg-amber-100/50 backdrop-blur"
            >
              {audioPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setAudioMuted(!audioMuted)}
              className="text-amber-700 hover:bg-amber-100/50 backdrop-blur"
            >
              {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container max-w-6xl mx-auto px-4 py-12 space-y-20">
        {/* Hero section */}
        <section className="text-center space-y-8 py-12">
          {/* Decorative icons with animation */}
          <div className="flex justify-center gap-8 mb-8">
            <div className="transform hover:scale-110 transition-transform duration-300 animate-bounce" style={{ animationDelay: "0s" }}>
              <img src="/icon-church.png" alt="Igreja" className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300 animate-bounce" style={{ animationDelay: "0.2s" }}>
              <img src="/icon-hearts.png" alt="Corações" className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
            <div className="transform hover:scale-110 transition-transform duration-300 animate-bounce" style={{ animationDelay: "0.4s" }}>
              <img src="/icon-drama-hand-heart.png" alt="Dorama" className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-80 hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* J&A Symbol */}
          <div className="inline-block">
            <div className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-amber-700 via-rose-600 to-amber-700 bg-clip-text text-transparent animate-pulse">
              J&A
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-amber-900">
              Um Jantar Especial
            </h1>
            <p className="text-lg md:text-xl text-amber-800">
              Anderson & Janine
            </p>
            <p className="text-base md:text-lg text-rose-700 font-semibold">
              Uma noite de amor, música e sabor
            </p>
          </div>

          {/* Photo Carousel */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-rose-400/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/40 backdrop-blur-sm hover:shadow-3xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={photos[currentPhotoIndex]}
                  alt="Anderson e Janine"
                  className="w-full h-96 md:h-[500px] object-cover transition-all duration-500"
                />
              </div>

              {/* Carousel controls */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 transform hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6 text-amber-900" />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 transform hover:scale-110"
              >
                <ChevronRight className="w-6 h-6 text-amber-900" />
              </button>

              {/* Carousel indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPhotoIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentPhotoIndex
                        ? "bg-white w-8"
                        : "bg-white/50 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Menu section */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
              Cardápio da Noite
            </h2>
            <div className="flex justify-center gap-4">
              <div className="w-12 h-1 bg-gradient-to-r from-amber-700 to-rose-600 rounded-full"></div>
              <div className="w-12 h-1 bg-gradient-to-r from-rose-600 to-amber-700 rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-300/20 to-rose-300/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
                <Card className="relative overflow-hidden border-2 border-white/40 bg-white/60 backdrop-blur-md hover:bg-white/80 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                  <div className="p-6 space-y-4 text-center">
                    <div className="text-5xl">{item.emoji}</div>
                    <div>
                      <h3 className="text-lg font-bold text-amber-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-amber-800 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Entertainment section */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
              Depois do Jantar
            </h2>
            <p className="text-amber-800 text-lg">Escolha o que você gostaria de assistir</p>
            <div className="flex justify-center gap-4">
              <div className="w-12 h-1 bg-gradient-to-r from-rose-600 to-amber-700 rounded-full"></div>
              <div className="w-12 h-1 bg-gradient-to-r from-amber-700 to-rose-600 rounded-full"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {entertainmentOptions.map((option) => (
              <div
                key={option.id}
                className="group relative cursor-pointer"
                onClick={() => handleEntertainmentSelect(option.id)}
              >
                <div className={`absolute inset-0 rounded-2xl blur-xl transition-all duration-300 ${
                  selectedEntertainment === option.id
                    ? "bg-gradient-to-br from-amber-400/40 to-rose-400/40 blur-2xl"
                    : "bg-gradient-to-br from-amber-300/20 to-rose-300/20 group-hover:blur-2xl"
                }`}></div>
                <Card className={`relative overflow-hidden border-2 transition-all duration-300 transform hover:scale-105 ${
                  selectedEntertainment === option.id
                    ? "border-amber-500 bg-gradient-to-br from-amber-100/80 to-rose-100/80 backdrop-blur-md shadow-2xl scale-105"
                    : "border-white/40 bg-white/60 backdrop-blur-md hover:bg-white/80 hover:shadow-xl"
                }`}>
                  <div className="p-8 space-y-6 text-center">
                    {option.icon ? (
                      <img src={option.icon} alt={option.title} className="w-20 h-20 mx-auto object-contain" />
                    ) : (
                      <div className="text-6xl">{option.emoji}</div>
                    )}
                    <div>
                      <h3 className="text-2xl font-bold text-amber-900 mb-2">
                        {option.title}
                      </h3>
                      <p className="text-amber-800">{option.description}</p>
                    </div>
                    {selectedEntertainment === option.id && (
                      <div className="pt-4 flex justify-center gap-2">
                        <Heart className="w-5 h-5 text-rose-600 fill-rose-600 animate-pulse" />
                        <span className="inline-block px-4 py-2 bg-gradient-to-r from-amber-600 to-rose-600 text-white rounded-full text-sm font-semibold">
                          Selecionado
                        </span>
                        <Heart className="w-5 h-5 text-rose-600 fill-rose-600 animate-pulse" />
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Footer message */}
        <section className="text-center py-12 space-y-6 border-t-2 border-amber-200/30">
          <img src="/icon-hearts.png" alt="Corações" className="w-12 h-12 mx-auto object-contain opacity-60" />
          <p className="text-amber-800 text-lg italic max-w-2xl mx-auto">
            "O amor é como a música, não se explica, apenas se sente."
          </p>
          <p className="text-amber-700 text-base font-semibold">
            Com todo o amor, Anderson 💚
          </p>
        </section>
      </main>
    </div>
  );
}
