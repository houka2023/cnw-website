const services = [
  {
    icon: "💻",
    title: "システム設計・開発・保守",
    desc: "要件定義から設計・実装・テスト・保守まで、システムライフサイクル全体をカバーします。通信・金融・行政など多分野での豊富な実績を持ちます。",
    tags: ["Java", "C/C++", "C#", "Oracle", ".NET", "Linux"],
  },
  {
    icon: "🌏",
    title: "中国関係コンサルタント",
    desc: "中国市場への進出支援、中国企業との技術提携、オフショア開発の橋渡しなど、日中間ビジネスに関するコンサルティングを提供します。",
    tags: ["オフショア開発", "技術提携", "市場参入支援"],
  },
  {
    icon: "📦",
    title: "ソフトウェアパッケージ販売",
    desc: "業務効率化に直結するソフトウェアパッケージをご提案・販売します。導入後のサポートも含めてワンストップで対応いたします。",
    tags: ["業務効率化", "導入支援", "保守サポート"],
  },
  {
    icon: "📝",
    title: "翻訳業務",
    desc: "技術文書・仕様書・契約書など、IT分野の専門知識を持つスタッフが日中間の翻訳・通訳を行います。正確さと専門性を両立します。",
    tags: ["技術文書翻訳", "IT専門対応", "日中対応"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-medium tracking-[0.2em] uppercase">
            Services
          </span>
          <h2 className="text-blue-950 text-3xl md:text-4xl font-bold mt-2 mb-6">
            事業内容
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-4xl mb-5">{service.icon}</div>
              <h3 className="text-blue-950 text-xl font-bold mb-3 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">{service.desc}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
