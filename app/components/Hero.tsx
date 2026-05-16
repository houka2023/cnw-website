export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-blue-950">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-blue-700/20 blur-3xl" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-blue-300 text-sm font-medium tracking-[0.4em] uppercase mb-8">
          Since 1996
        </p>
        <h1 className="text-white text-4xl md:text-6xl font-bold mb-4 leading-tight">
          高質・高速・低価・創造
        </h1>
        <p className="text-blue-300 text-base md:text-lg mb-8 tracking-widest">
          High Quality · High Speed · Low Cost · More Creation
        </p>
        <p className="text-blue-100/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-12">
          優秀なコンピュータサイエンス技術者集団と豊富な海外エンジニアリングリソースにより、
          お客様の課題解決を支援いたします。
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="px-8 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-medium rounded-full transition-colors duration-200"
          >
            事業内容を見る
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-blue-400/60 hover:border-white text-blue-200 hover:text-white font-medium rounded-full transition-colors duration-200"
          >
            お問い合わせ
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-blue-400 text-xs tracking-[0.3em]">
        <span className="mb-2">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-blue-400 to-transparent" />
      </div>
    </section>
  );
}
