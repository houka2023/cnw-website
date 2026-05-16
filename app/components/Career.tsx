const positions = [
  { title: "プロジェクトリーダー", level: "マネジメント" },
  { title: "システムエンジニア (SE)", level: "上流〜実装" },
  { title: "プログラマー", level: "実装" },
  { title: "営業管理", level: "ビジネス" },
];

const skills = [
  "Windows", "Unix", "Linux", "Oracle", ".NET",
  "Java", "XML", "VC++", "VB", "C/C++", "PL/SQL",
];

const requirements = [
  { label: "優遇条件", value: "各職種の経験者を優遇" },
  { label: "待遇", value: "当社規定より優遇、残業手当・昇給・賞与・年休制度有" },
  { label: "勤務地", value: "社内及び東京都内" },
];

export default function Career() {
  return (
    <section id="career" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-medium tracking-[0.2em] uppercase">
            Career
          </span>
          <h2 className="text-blue-950 text-3xl md:text-4xl font-bold mt-2 mb-6">
            採用情報
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-blue-950 text-xl font-bold mb-6">募集職種</h3>
            <div className="space-y-4">
              {positions.map((pos) => (
                <div
                  key={pos.title}
                  className="flex items-center gap-4 bg-white rounded-xl p-5 border border-slate-100 hover:border-blue-200 hover:shadow-sm transition-all"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600 shrink-0" />
                  <div>
                    <div className="text-blue-950 font-semibold">{pos.title}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{pos.level}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-blue-950 text-xl font-bold mb-6">募集要件</h3>
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-5 border border-slate-100">
                <div className="text-blue-700 font-semibold text-sm mb-3">必要スキル</div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {requirements.map((req) => (
                <div key={req.label} className="bg-white rounded-xl p-5 border border-slate-100">
                  <div className="text-blue-700 font-semibold text-sm mb-1.5">{req.label}</div>
                  <p className="text-slate-600 text-sm">{req.value}</p>
                </div>
              ))}

              <div className="bg-blue-700 rounded-xl p-5">
                <div className="text-blue-100 font-semibold text-sm mb-2">応募方法</div>
                <p className="text-blue-200 text-sm leading-relaxed">
                  履歴書（希望職種明記）・技術経歴書を、メール・FAX・郵送にてお送りください。詳細は面談にてご説明します。
                </p>
                <a
                  href="mailto:zhao@cnw-grp.com"
                  className="inline-block mt-3 text-white font-medium text-sm underline underline-offset-2 hover:text-blue-200 transition-colors"
                >
                  zhao@cnw-grp.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
