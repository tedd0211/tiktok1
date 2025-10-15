function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#FE2C55]/10 via-black to-[#25F4EE]/10 pointer-events-none"></div>

      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#FE2C55]/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#25F4EE]/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-md w-full space-y-8 text-center">
        <div className="animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight text-glow">
            Promoção do TikTok voltou, Ganhe 100,00 agora mesmo!
          </h1>
        </div>

        <div className="animate-fadeInUp animate-delay-200">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-200 mb-10 leading-relaxed">
            Click em um dos botões e abra o seu TikTok para sacar seus 100,00.
          </h2>
        </div>

        <div className="space-y-6 animate-fadeInUp animate-delay-400">
          <a
            href="https://vm.tiktok.com/ZMH7WqsVNftxD-e3lEw/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-[#FE2C55] hover:bg-[#FE2C55]/90 text-white font-bold text-lg py-5 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 pulse-glow-pink"
          >
            Abrir TikTok - Android
          </a>

          <a
            href="https://vm.tiktok.com/ZMH7Wb2S51DkH-5z3k5/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-[#25F4EE] hover:bg-[#25F4EE]/90 text-black font-bold text-lg py-5 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 pulse-glow-cyan"
          >
            Abrir TikTok - iPhone
          </a>
        </div>

        <div className="animate-fadeInUp animate-delay-600 pt-8">
          <div className="inline-flex items-center space-x-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-[#FE2C55] rounded-full animate-pulse"></div>
            <span>Oferta por tempo limitado</span>
            <div className="w-2 h-2 bg-[#25F4EE] rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
