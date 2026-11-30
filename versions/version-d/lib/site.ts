// Site-wide content shared by every page. Facts come from the current CNW site.

export const company = {
  name: "株式会社チャイナネットワーク",
  nameEn: "China Network Co., Ltd.",
  short: "CNW",
  email: "info@cnw-grp.com",
  representative: "代表取締役社長 趙立剛",
  philosophyWords: ["高質", "高速", "低価", "創造"],
};

// The message the whole site leads with.
export const vision = {
  en: "From People to Value",
  headline: "人を提供する会社から、価値を提供する会社へ。",
  body: "私たちは、人材の提供だけではなく、お客様の課題解決と事業成長につながる価値を提供します。",
};

export type Office = {
  key: "tokyo" | "hangzhou";
  label: string;
  cityJa: string;
  cityEn: string;
  timeZone: string;
  rows: [string, string][];
  established: string;
};

export const offices: Office[] = [
  {
    key: "tokyo",
    label: "東京本社",
    cityJa: "東京",
    cityEn: "Tokyo",
    timeZone: "Asia/Tokyo",
    established: "1996年",
    rows: [
      ["会社名", "株式会社チャイナネットワーク"],
      ["英語名", "China Network Co., Ltd.（略称：CNW）"],
      ["所在地", "〒179-0075 東京都練馬区高松1-31-12"],
      ["代表者", "代表取締役社長 趙立剛"],
      ["設立", "1996年6月20日"],
      ["資本金", "1,000万円"],
      ["メール", "info@cnw-grp.com"],
    ],
  },
  {
    key: "hangzhou",
    label: "杭州開発拠点",
    cityJa: "杭州",
    cityEn: "Hangzhou",
    timeZone: "Asia/Shanghai",
    established: "2000年",
    rows: [
      ["会社名", "杭州立盛軟件開発有限公司"],
      ["英語名", "Hangzhou Lisheng Software Development Co., Ltd"],
      ["所在地", "中国杭州市西湖区黄姑山路29号 頤高創業大厦902"],
      ["代表者", "代表取締役社長 趙立剛"],
      ["設立", "2000年"],
      ["資本金", "18万USドル"],
      ["電話", "0571-5683-2370"],
      ["FAX", "0571-5683-2371"],
      ["Web", "www.hzlssd.com"],
    ],
  },
];

export const message = [
  "二十一世紀の世界は、激変の時代を迎えています。インターネットに代表される情報通信ネットワークの普及・拡大により、情報産業はハードウェアからソフトウェア中心の時代へと移り、今またネットワークの時代へと変遷を遂げています。",
  "こうした状況のなか、株式会社チャイナネットワークは、優秀なコンピュータサイエンス技術者集団とそれを支える豊富な海外エンジニアリングリソースによる多彩なサービスを、お客様ならびにお取引先の各位に提供してまいりました。",
  "1996年の設立から長年にわたって築き上げた信頼と実績を最大の財産とし、「高質・高速・低価・創造」を理念として、激変の時代のなかで戦ってまいります。",
];

export const philosophy = [
  { title: "お客様本位", desc: "お客様のニーズを最優先に考え、最適なソリューションを提供します。" },
  { title: "チャレンジ精神", desc: "新技術への積極的な挑戦と革新的なアプローチで課題に向き合います。" },
  { title: "人間性重視", desc: "社員一人ひとりの人格を尊重し、働きやすい環境を大切にします。" },
  { title: "効率経営", desc: "無駄を省き、高い生産性と品質を両立した経営を実践します。" },
  { title: "社会貢献", desc: "IT技術を通じて社会インフラの発展と地域社会への貢献を目指します。" },
  { title: "日中間交流", desc: "日本と中国の架け橋として、技術・文化の交流を促進します。" },
];

export type Service = {
  slug: string;
  title: string;
  /** English heading shown above the Japanese title */
  en: string;
  /** Title split into short lines for the round links on the home page */
  lines: string[];
  lead: string;
  desc: string;
  tags: string[];
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "development",
    title: "システム設計・開発・保守",
    en: "System Development",
    lines: ["システム設計", "開発・保守"],
    lead: "要件定義から保守まで、システムのライフサイクル全体を一貫して担当します。",
    desc: "通信・金融・行政・製造業など多分野での実績を活かし、要件定義から設計・実装・テスト・保守まで一貫して対応します。レガシー資産を活かしたモダナイゼーションも得意としています。",
    tags: ["Java", "C/C++", "C#", "Python", ".NET", "Oracle", "PostgreSQL", "Linux"],
    bullets: [
      "業務システム開発（金融基幹系・行政文書管理など）",
      "通信インフラ向けシステム開発・運用ツール",
      "Webシステム／クラウド対応案件",
      "オフショア連携によるコスト最適化",
    ],
  },
  {
    slug: "consulting",
    title: "コンサルタント",
    en: "Consulting",
    lines: ["コンサルタント"],
    lead: "中国市場への進出から技術提携まで、日中間のビジネスを支援します。",
    desc: "中国市場への進出支援、中国企業との技術提携、オフショア開発の橋渡しなど、日中間ビジネスに関するコンサルティングを提供します。杭州拠点と連携した現地リソースのアレンジも可能です。",
    tags: ["市場参入支援", "技術提携", "オフショア開発", "現地調査"],
    bullets: [
      "中国市場進出のフィージビリティ調査",
      "日中合弁・技術提携先の選定支援",
      "オフショア開発体制の構築・運用支援",
      "日中ビジネス慣習・契約面のアドバイス",
    ],
  },
  {
    slug: "packages",
    title: "ソフトウェアパッケージ・機器の輸入及び販売",
    en: "Software & Equipment",
    lines: ["ソフトウェア", "パッケージ・機器の", "輸入及び販売"],
    lead: "業務に役立つソフトウェアパッケージと機器を、輸入から導入・保守まで担当します。",
    desc: "業務効率化に直結するソフトウェアパッケージや機器を、輸入・ご提案・販売します。導入後のカスタマイズ・サポートも含めてワンストップで対応します。",
    tags: ["業務効率化", "輸入・販売", "導入支援", "保守サポート", "カスタマイズ"],
    bullets: [
      "ソフトウェアパッケージ・機器の輸入及び販売",
      "業務パッケージの選定・導入支援",
      "現場に合わせたカスタマイズ開発",
      "導入後の継続的な保守・運用サポート",
    ],
  },
  {
    slug: "translation",
    title: "翻訳",
    en: "Translation",
    lines: ["翻訳"],
    lead: "IT分野の知識を持つスタッフが、正確に日中翻訳します。",
    desc: "技術文書・仕様書・契約書など、IT分野の専門知識を持つスタッフが日中間の翻訳・通訳を行います。一般的な翻訳業者では難しい技術的な細部まで、正確さと専門性を両立します。",
    tags: ["技術文書翻訳", "仕様書翻訳", "通訳", "契約書"],
    bullets: [
      "システム仕様書・設計書の日中翻訳",
      "技術契約書・NDA等の翻訳",
      "商談・技術会議における通訳",
    ],
  },
];

export const positions = [
  { title: "プロジェクトリーダー", desc: "プロジェクト全体の管理・進行を担います。" },
  { title: "システムエンジニア（SE）", desc: "要件定義・設計から実装・テストまで担当します。" },
  { title: "プログラマー", desc: "設計に基づきコーディング・単体テストを担当します。" },
  { title: "営業管理", desc: "顧客対応・案件管理を担当します。" },
];

export const skills = ["Windows", "Unix", "Linux", "Oracle", ".NET", "Java", "XML", "VC++", "VB", "C/C++", "PL/SQL", "Python"];

export const requirements: [string, string][] = [
  ["優遇条件", "各職種の経験者を優遇します。"],
  ["待遇", "当社規定より優遇。残業手当・昇給・賞与・年休制度あり。"],
  ["勤務地", "社内および東京都内（案件先により異なります）。"],
  ["応募方法", "履歴書・職務経歴書をメールでお送りください。"],
];

export const nav = [
  { href: "/services/", label: "事業", en: "Services" },
  { href: "/projects/", label: "実績", en: "Works" },
  { href: "/about/", label: "会社概要", en: "Company" },
  { href: "/company/", label: "拠点", en: "Offices" },
  { href: "/career/", label: "採用", en: "Careers" },
  { href: "/contact/", label: "お問い合わせ", en: "Contact" },
];
