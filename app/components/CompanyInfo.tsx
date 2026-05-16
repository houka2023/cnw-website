const japanInfo = [
  ["会社名", "株式会社チャイナネットワーク"],
  ["英語名", "China Network Co., Ltd.（略称：CNW）"],
  ["所在地", "〒179-0075 東京都練馬区高松１－３１－１２"],
  ["代表者", "代表取締役社長 趙立剛"],
  ["設立", "1996年6月20日"],
  ["資本金", "1,000万円"],
  ["メール", "zhao@cnw-grp.com"],
];

const chinaInfo = [
  ["会社名", "杭州立盛軟件開発有限公司"],
  ["英語名", "Hangzhou Lisheng Software Development Co., Ltd"],
  ["所在地", "中国杭州市西湖区黄姑山路29号頤高創業大厦902"],
  ["代表者", "代表取締役社長 趙立剛"],
  ["設立", "2000年"],
  ["資本金", "18万USドル"],
  ["電話", "0571-5683-2370"],
  ["FAX", "0571-5683-2371"],
];

export default function CompanyInfo() {
  return (
    <section id="company" className="py-24 bg-blue-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-blue-400 text-sm font-medium tracking-[0.2em] uppercase">
            Company Info
          </span>
          <h2 className="text-white text-3xl md:text-4xl font-bold mt-2 mb-6">
            グループ情報
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-900/50 border border-blue-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🇯🇵</span>
              <div>
                <h3 className="text-white text-xl font-bold">日本本社</h3>
                <p className="text-blue-400 text-xs mt-0.5">Tokyo, Japan</p>
              </div>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {japanInfo.map(([label, value]) => (
                  <tr key={label} className="border-b border-blue-800/50 last:border-0">
                    <td className="text-blue-400 py-3 pr-4 font-medium whitespace-nowrap align-top">
                      {label}
                    </td>
                    <td className="text-blue-100 py-3 leading-relaxed">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-blue-900/50 border border-blue-800 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🇨🇳</span>
              <div>
                <h3 className="text-white text-xl font-bold">杭州支社</h3>
                <p className="text-blue-400 text-xs mt-0.5">Hangzhou, China</p>
              </div>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {chinaInfo.map(([label, value]) => (
                  <tr key={label} className="border-b border-blue-800/50 last:border-0">
                    <td className="text-blue-400 py-3 pr-4 font-medium whitespace-nowrap align-top">
                      {label}
                    </td>
                    <td className="text-blue-100 py-3 leading-relaxed">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
