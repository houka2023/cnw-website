const philosophy = [
  {
    title: "お客様本位",
    desc: "お客様のニーズを最優先に考え、最適なソリューションを提供します",
  },
  {
    title: "チャレンジ精神",
    desc: "新技術への積極的な挑戦と革新的なアプローチで課題に向き合います",
  },
  {
    title: "人間性重視",
    desc: "社員一人ひとりの人格を尊重し、働きやすい環境を大切にします",
  },
  {
    title: "効率経営",
    desc: "無駄を省き、高い生産性と品質を両立した経営を実践します",
  },
  {
    title: "社会貢献",
    desc: "IT技術を通じて社会インフラの発展と地域社会への貢献を目指します",
  },
  {
    title: "日中間交流",
    desc: "日本と中国の架け橋として、技術・文化の交流を促進します",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-medium tracking-[0.2em] uppercase">
            About Us
          </span>
          <h2 className="text-blue-950 text-3xl md:text-4xl font-bold mt-2 mb-6">
            会社概要・経営理念
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto" />
        </div>

        <div className="bg-blue-950 rounded-2xl p-8 md:p-12 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-blue-800/25 rounded-full -translate-y-1/3 translate-x-1/3" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <p className="text-blue-200 text-base md:text-lg leading-relaxed">
              21世紀の世界は激変の時代を迎えています。インターネットに代表される情報通信ネットワークが普及・拡大により、
              情報産業がハードウェアからソフトウェア中心の時代へと移ったように、今またネットワークの時代へと変遷を遂げています。
            </p>
            <p className="text-blue-100 text-base md:text-lg leading-relaxed">
              こうした状況のなか、株式会社チャイナネットワークは優秀なコンピュータサイエンス技術者集団と
              それを支える豊富な海外エンジニアリングリソースによる多彩なサービスをお客様ならびにお取引先の各位に提供致します。
            </p>
            <p className="text-white text-base md:text-lg leading-relaxed font-medium">
              1996年の設立から長年にわたって築き上げた信頼と実績を最大の財産とし、
              「高質・高速・低価・創造」を理念として、激変の時代のなか戦っていきたく存じます。
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-blue-950 text-2xl font-bold text-center mb-10">経営理念</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {philosophy.map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 border border-slate-100 rounded-xl p-6 hover:border-blue-200 hover:shadow-md transition-all duration-200"
              >
                <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h4 className="text-blue-950 font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
