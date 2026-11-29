export type ProjectSummary = {
  slug: string;
  title: string;
  client: string;
  industry: "鉄道" | "通信" | "金融" | "行政" | "その他";
  tech: string[];
  excerpt?: string;
  featured?: boolean;
  /** AI is central to this project; lists mark it with an "AI" tag. */
  ai?: boolean;
};

// Overview-level showcase for a project we describe without full details.
export type ProjectHighlight = {
  overview: string[];
  pillars: { tag: string; title: string; body: string }[];
  aiRoles: { title: string; body: string }[];
  note: string;
};

export type ProjectDetail = ProjectSummary & {
  period: string;
  role: string;
  scale?: string;
  background: string[];
  systemOverview: string[];
  evaluationModel?: {
    title: string;
    description: string;
    axes: { name: string; description: string; metrics: string[] }[];
  };
  themes?: string[];
  features?: { category: string; items: string[] }[];
  dataSources?: { name: string; items: string[] }[];
  architecture?: { layer: string; description: string }[];
  cnwScope?: string[];
  team?: { role: string; count: string }[];
};

export const projects: ProjectSummary[] = [
  {
    slug: "rail-wheelset-ai-inspection",
    title: "高速鉄道 輪軸探傷AI判定支援システム",
    client: "某鉄道輪軸メーカーグループ",
    industry: "鉄道",
    tech: ["AI画像解析", "超音波波形解析", "類似事例検索", "探傷ロボット連携", "ナレッジベース", "Web／モバイル"],
    excerpt:
      "高速鉄道の安全は、車輪と車軸の小さなキズを見逃さないことから始まります。ベテラン検査員の目と経験をAIが受け継ぎ、探傷ロボットと一緒にキズの判定を支えるシステムをつくりました。海外にも輸出しています。",
    featured: true,
    ai: true,
  },
  {
    slug: "municipal-visualization",
    title: "自治体ターゲット選定支援システム PoC開発・検証",
    client: "某大手SIerグループ",
    industry: "行政",
    tech: ["Python", "Django", "PostgreSQL", "Webクローリング", "テキストマイニング", "Linux"],
    excerpt:
      "全国1,700以上の自治体を対象に、オープンデータと定性データを掛け合わせて自治体特性を可視化するWEBシステムのPoC開発・検証（PH2.0）。",
  },
  // 通信
  { slug: "telecom-transmission-mgmt", title: "伝送路予実管理システム", client: "某通信大手", industry: "通信", tech: ["Windows", "Oracle", "Java", "JSP", "PL/SQL"] },
  { slug: "telecom-equipment-usage", title: "設備使用実績管理システム", client: "某通信大手", industry: "通信", tech: ["Windows", "Oracle", "Java", "JSP", "PL/SQL"] },
  { slug: "telecom-transmission-alarm", title: "伝送路警報システム", client: "某通信大手", industry: "通信", tech: ["C/C++", "Unix"] },
  { slug: "telecom-neo", title: "NEOシステム", client: "某通信大手", industry: "通信", tech: ["Windows", "Unix", "Oracle", "Pro C", "PL/SQL"] },
  { slug: "telecom-spirit-aix", title: "SPIRITポーティング（AIX版）", client: "某通信大手", industry: "通信", tech: ["Unix", "Oracle", "C/C++", "PL/SQL"] },
  { slug: "telecom-sg-tool", title: "SGツール開発", client: "某通信大手", industry: "通信", tech: ["Unix", "Oracle", "C/C++", "PL/SQL"] },
  { slug: "telecom-prepaid-card", title: "プリペイドカード総合管理システム", client: "某通信大手", industry: "通信", tech: ["Windows", "Unix", "Oracle", "Pro C", "Tippler"] },
  { slug: "telecom-gess", title: "GESSシステム", client: "某通信大手", industry: "通信", tech: ["Windows", "Oracle", "VB 6.0", "PL/SQL"] },
  { slug: "telecom-mobile-mailer-cn", title: "携帯電話メーラー開発（中国向け）", client: "某通信大手", industry: "通信", tech: ["Linux", "C/C++"] },
  { slug: "telecom-map-info", title: "局舎・伝送路地図情報管理システム", client: "某通信大手", industry: "通信", tech: ["Windows", "Oracle", "VC++ 6.0", "数値地図"] },
  { slug: "telecom-nets", title: "NETSシステム", client: "某通信大手", industry: "通信", tech: ["Windows", "Oracle", "VB 6.0", "PL/SQL"] },
  { slug: "telecom-next-gen-test-tool", title: "次期携帯通信テストツール開発", client: "某通信大手", industry: "通信", tech: ["Unix", "C/C++"] },
  { slug: "telecom-fellowship-ipv6", title: "FellowShipデモ(IPv6)システム", client: "某大手", industry: "通信", tech: ["Linux", "Windows", "PostgreSQL", "C/C++", "Java"] },
  { slug: "broadcast-news-support", title: "テレビ報道支援システム", client: "某大手放送局", industry: "通信", tech: ["Windows", "Oracle", "C#", "Spread 7.0J", "ActiveReports"] },
  { slug: "telecom-next-platform", title: "次期基盤開発", client: "某通信会社", industry: "通信", tech: ["OSM-UIM", "Java", "PL/SQL"] },
  { slug: "travel-itinerary-mgmt", title: "券簿・行程予約管理", client: "某旅行会社", industry: "通信", tech: ["Windows", "Oracle", "C#"] },
  // 金融
  { slug: "finance-loan-decision", title: "融資稟議システム", client: "某地方銀行", industry: "金融", tech: ["Windows", "Oracle", "C#", "PL/SQL"] },
  { slug: "finance-self-assessment", title: "自己査定システム", client: "某信金組合", industry: "金融", tech: ["Windows", "Oracle", "VC++ 6.0", "VB 6.0", "PB"] },
  { slug: "finance-credit-rating", title: "格付けシステム", client: "某信金組合", industry: "金融", tech: ["Windows", "Oracle", "VC++ 6.0", "VB 6.0", "PB"] },
  { slug: "finance-investment-trust", title: "投信窓売システム", client: "某銀行", industry: "金融", tech: ["Unix", "Oracle", "C/C++"] },
  { slug: "finance-nochu-funds", title: "農中資金総合管理システム", client: "農中", industry: "金融", tech: ["Unix", "Oracle", "C"] },
  { slug: "finance-ja-funds", title: "JAシステム資金管理システム", client: "某JA", industry: "金融", tech: ["Unix", "COBOL"] },
  { slug: "finance-telephone-banking", title: "テレホンバンキングシステム", client: "某銀行", industry: "金融", tech: ["Unix", "Windows", "C/C++", "VB 4.0"] },
  { slug: "finance-peer-mgmt", title: "同業者管理システム", client: "某証券会社", industry: "金融", tech: ["Windows", "Oracle", "VC 5.0"] },
  { slug: "finance-next-core", title: "次期勘定系システム", client: "某銀行", industry: "金融", tech: ["Unix", "Oracle", "C/C++"] },
  { slug: "finance-fact", title: "FACTシステム", client: "某銀行", industry: "金融", tech: ["Windows", "VB 5.0"] },
  { slug: "finance-ic-card-cash", title: "電子現金の利用者登録・ICカード発行システム", client: "某金融機関", industry: "金融", tech: ["Windows", "VC 5.0", "VB 5.0"] },
  { slug: "finance-loan-support", title: "融資支援システム開発", client: "某銀行", industry: "金融", tech: ["Windows", "SQLServer", "C#"] },
  // 行政
  { slug: "gov-doc-mgmt", title: "総合文書管理", client: "某県庁", industry: "行政", tech: ["Windows", "Oracle", "VB.NET"] },
  { slug: "gov-ic-card-admin", title: "行政管理ICカード", client: "某市役所", industry: "行政", tech: ["Windows", "Java"] },
  { slug: "gov-hr-medical", title: "人事・医療システム", client: "某市役所", industry: "行政", tech: ["Windows", "Oracle", "VC++ 6.0"] },
  { slug: "gov-e-application", title: "電子政府・電子申請", client: "政府機関", industry: "行政", tech: ["Windows", "Solaris", "Oracle", "Java"] },
  { slug: "gov-jicsap", title: "JICSAPシステム 電子パスポート・電子カルテ・電子マネー", client: "公的機関", industry: "行政", tech: ["Windows", "Java", "VC++ 6.0"] },
  { slug: "gov-ocr-insurance", title: "OCRシステム", client: "国民健康保険連合会", industry: "行政", tech: ["Windows", "Unix", "Oracle", "VB 5.0", "VC 5.0", "Pro C"] },
  { slug: "gov-payroll", title: "給与計算パッケージ", client: "某市役所", industry: "行政", tech: ["Windows", "Unix", "PB", "VC++ 6.0", "COBOL"] },
  { slug: "gov-farmland", title: "農地管理システム", client: "某県庁", industry: "行政", tech: ["Windows", "Java", "ArcIMS 3.1"] },
  { slug: "gov-regional-bureau", title: "地方整備局向けシステム開発", client: "地方整備局", industry: "行政", tech: ["Windows", "Oracle", "C#"] },
  // その他
  { slug: "logistics-rfid", title: "物流管理システム（RFID）", client: "某大手", industry: "その他", tech: ["Windows", "SQLServer", "VC++ 6.0", "Borland C"] },
  { slug: "logistics-pharma", title: "物流管理システム", client: "某薬品会社", industry: "その他", tech: ["Windows", "Oracle", "VB 6.0"] },
  { slug: "housing-3d-cad", title: "三次元住宅設計システム（DigiD）", client: "某住宅メーカー", industry: "その他", tech: ["Windows", "VC++ 6.0"] },
  { slug: "factory-hcad-linkage", title: "H-CAD工場連動システム", client: "某製造業", industry: "その他", tech: ["Windows", "VC++ 5.0"] },
  { slug: "cm-broadcast-mgmt", title: "CM放送管理システム", client: "某広告会社", industry: "その他", tech: ["Windows", "VC++ 5.0"] },
  { slug: "english-test-system", title: "英検システム", client: "某教育機関", industry: "その他", tech: ["Windows", "Oracle", "Java", "Flash"] },
  { slug: "security-intrusion-prevention", title: "不正アクセス防止システム", client: "某セキュリティベンダー", industry: "その他", tech: ["Unix", "C/C++"] },
  { slug: "doc-archive-tcab", title: "原本保守システム（TCAB）", client: "某大手", industry: "その他", tech: ["Windows", "Java", "VC++ 6.0", "Notes 4.5"] },
  { slug: "printer-security", title: "プリンタセキュリティシステム", client: "某機器メーカー", industry: "その他", tech: ["Windows", "Visual Studio (C++)", "PostgreSQL"] },
  { slug: "digital-watermark", title: "電子透かしシステム", client: "某セキュリティベンダー", industry: "その他", tech: ["Windows", "VC++ 6.0"] },
];

export const projectDetails: Record<string, ProjectDetail> = {
  "municipal-visualization": {
    slug: "municipal-visualization",
    title: "自治体ターゲット選定支援システム PoC開発・検証",
    client: "某大手SIerグループ",
    industry: "行政",
    tech: ["Python", "Django", "PostgreSQL", "Webクローリング", "テキストマイニング", "オープンデータ連携", "Linux"],
    excerpt:
      "全国1,700以上の自治体を対象に、オープンデータと定性データを掛け合わせて自治体特性を可視化するWEBシステムのPoC開発・検証（PH2.0）。",
    period: "2022年7月 〜 2023年5月（PH2.0）",
    role: "PoC試作・検証 / プロトタイプ設計・実装 / クローリング・テキストマイニング技術検証",
    scale: "日中混成チーム 約8名（CNW日本・杭州拠点合同）",
    background: [
      "公共ソリューションを取り扱う事業部門では、一元管理された自治体情報が存在せず、各担当者の独自視点と自助努力による情報整理に依存していた。",
      "より効果的かつ効率的な営業戦略・提案を行うため、自治体情報の可視化による意思決定支援が課題として挙げられていた。",
      "本プロジェクトでは、オープンデータを基にした「自治体基礎力」「自治体特性」「情報化潜在力」の3軸で全国の自治体を可視化する仕組みを構築するPoCを実施。",
    ],
    systemOverview: [
      "全国1,700以上の自治体を対象とした、ターゲット選定支援のためのWEBシステム。",
      "e-Stat（政府統計の総合窓口）等で公開されているオープンデータ（定量データ）と、ヒアリング・WEBクローリングで取得する定性データを掛け合わせて自治体像を可視化。",
      "分析モデルは、将来的な拡張性（分析モデル追加・機能拡充）を考慮した、汎用性のあるデータ保持仕様で設計。",
    ],
    evaluationModel: {
      title: "3つの評価軸 × 8指標",
      description:
        "自治体の全体像を掴むため、3つの評価要素を仮定義。それぞれ8項目の評価指標によって構成される。",
      axes: [
        {
          name: "自治体基礎力",
          description: "自治体の規模・財政・人口構成を表す基礎指標",
          metrics: [
            "人口",
            "人口増減率",
            "予算（決算ベース歳出）",
            "財政指数",
            "公債費負担比率",
            "総生産額",
            "事業所数",
            "生産年齢人口",
          ],
        },
        {
          name: "自治体特性",
          description: "産業構造・地域特性を表す指標",
          metrics: [
            "第一次産業生産額割合",
            "第二次産業生産額割合",
            "第三次産業生産額割合",
            "企業付加価値額",
            "自治体内従業地割合",
            "居住可能区域面積割合",
            "他県転入者人口割合",
            "外国人居住者割合",
          ],
        },
        {
          name: "情報化潜在力",
          description: "情報化推進力・1人あたりの生産性を表す指標",
          metrics: [
            "第一次産業1就業者あたり生産額",
            "第二次産業1就業者あたり生産額",
            "第三次産業1就業者あたり生産額",
            "総生産額／居住可能区域面積",
            "情報通信業の専門的・技術的職業従事者",
            "職員1人当たり決算歳出額",
            "人口1人当たり情報システム経費",
            "公立学校1人当たりPC保有率",
          ],
        },
      ],
    },
    themes: [
      "ヘルスケア",
      "子育て",
      "観光",
      "高齢者",
      "移動・物流",
      "支払い",
      "行政",
      "医療介護",
      "教育",
      "エネルギーや水",
      "環境ゴミ",
      "防犯",
      "防災安全",
    ],
    features: [
      {
        category: "自治体情報検索・可視化",
        items: [
          "1,700以上の自治体情報を一覧表示・検索",
          "エリア、都道府県、テーマ、地理属性、気候属性による絞り込み検索",
          "海沿い／山沿いなど地理的特性での絞り込み",
          "自治体情報をレーダーチャート等でグラフィカルに表示",
        ],
      },
      {
        category: "クローリング・データマイニング",
        items: [
          "施政方針・基本計画・総合計画・個別計画・議会議事録・公約等を対象とするWEBクローリング",
          "テーマ毎の柔軟なキーワード管理（ファジー検索対応）",
          "PDF・WEBテキスト等の多様な公開情報の収集",
          "テキストマイニングによる出現キーワード抽出",
        ],
      },
      {
        category: "プリセット・マスタ管理",
        items: [
          "ケッペン気候区分・気温・降水量データのDB取込",
          "地理属性パラメータのDB取込",
          "自治体URL情報の一括取込・追加・編集・削除",
          "テーマ毎のプリセット項目管理",
        ],
      },
      {
        category: "ユーザ・運用管理",
        items: [
          "ID/パスワードによるログイン管理・パスワードリセット",
          "管理者・運用者・一般ユーザの3階層権限",
          "ユーザマスタ管理（新規・変更・削除）",
          "操作ログ・参照ログ収集、CSVエクスポート",
        ],
      },
    ],
    dataSources: [
      {
        name: "定量データ（オープンデータ）",
        items: [
          "国勢調査データ",
          "総務省 地方財政状況調査データ",
          "市町村民経済計算調査データ",
          "総務省・経産省 経済センサスデータ",
          "総務省統計局データ",
          "文部科学省 学校における教育の情報化の実態等に関する調査結果",
        ],
      },
      {
        name: "定性データ（収集・ヒアリング）",
        items: [
          "総合戦略・施政方針のキーワード",
          "部局毎実施計画のキーワード",
          "議会議事録の出現キーワード",
          "ニュースプレス・導入事例情報",
          "首長／副市長情報・マニフェスト",
          "気候区分・地理情報（非流動的データ）",
        ],
      },
    ],
    architecture: [
      { layer: "クローラー層", description: "URL管理・キーワード管理に基づくPDF/HTMLクローリング、テキストマイニング" },
      { layer: "データクレンジング層", description: "収集データの正規化・名寄せ・フォーマット統一" },
      { layer: "データストア", description: "定量データ・定性データ・システムデータ（ユーザ・ログ・マスタ）" },
      { layer: "分析エンジン", description: "標準偏差による偏差値、ユーグリッド距離分析（モジュール化）" },
      { layer: "情報表示", description: "レーダーチャート・リスト・ランキング・フィルタ／CSV出力" },
    ],
    cnwScope: [
      "クローリング／データマイニング／定性データ活用に関する技術調査・方式検討",
      "アーキテクチャ概要設計（インフラ／ミドルウェア／運用管理機能）",
      "プロトタイプ開発設計・実装・動作検証",
      "分析ロジックのモジュール化検証（ライブラリ形式での切り出し）",
      "手動による情報収集作業の手順整理（10自治体ピックアップでの試行）",
      "10自治体程度を対象とした個別機能検証",
      "利用マニュアル作成・PoC環境構築",
    ],
    team: [
      { role: "全体統括／プロジェクト管理", count: "PMO・支援含む" },
      { role: "プロト開発（設計・実装・試験）", count: "CNW日本＋杭州" },
      { role: "情報収集・データ整理・検証", count: "CNW日本＋杭州" },
    ],
  },
};

export const projectHighlights: Record<string, ProjectHighlight> = {
  "rail-wheelset-ai-inspection": {
    overview: [
      "高速鉄道の車輪と車軸（あわせて「輪軸」と呼びます）は、超音波などを使った探傷検査で、目に見えないキズまで調べます。ただ、波形を見て合否を見極める力は、長年の経験を積んだ一部の検査員に頼りがちでした。検査の記録も、つくったときと保守のときとで、別々に残っていました。",
      "そこで、輪軸1本ごとの検査記録を、つくられてから役目を終えるまで1本の線でつなぎました。その記録をもとにAIが過去の事例と照らし合わせ、検査員の判断を後ろから支えます。",
      "判断が難しいキズは、離れた拠点の専門家がオンラインで集まって結論を出します。その結論はそのまま知識として蓄えられ、次に似たキズが見つかったとき、全員の助けになります。",
    ],
    pillars: [
      {
        tag: "AI",
        title: "ベテランの目を、AIが受け継ぐ",
        body: "超音波の波形や検査画像をAIが読み取り、キズの疑いをすぐに知らせます。どんな種類のキズか、どのくらい確かかまで示すので、経験の浅い検査員の判断も支えられます。",
      },
      {
        tag: "ロボット",
        title: "ロボットが測り、AIが読み解く",
        body: "探傷ロボットが集めた検査データを、AIがそのまま解析します。測るところから判定の支援までが、ひとつながりです。",
      },
      {
        tag: "海外",
        title: "海外にも輸出",
        body: "できあがったシステムは、海外にも輸出しています。",
      },
    ],
    aiRoles: [
      {
        title: "キズの疑いを、まずAIが拾う",
        body: "超音波の波形、検査画像、現場でスマホで撮った写真。AIがまず目を通し、キズの疑いがあるものを拾い上げます。",
      },
      {
        title: "どんなキズかを見立てる",
        body: "亀裂なのか、内部の異物なのか、腐食なのか。AIが種類を見立て、その確かさと理由もあわせて示します。",
      },
      {
        title: "写真1枚から、似た事例を探す",
        body: "写真や波形を入れると、過去のよく似た事例をAIが探してきます。そのときどう判定し、どう処置したかまで分かります。",
      },
      {
        title: "キズの「育ち方」を見張る",
        body: "同じ輪軸の記録を時間の順に並べ、キズが大きくなっていないかをAIが見張ります。気になる変化があれば知らせます。",
      },
      {
        title: "測り直しが必要な記録に気づく",
        body: "うまく測れていない波形、ぼやけた画像、記入もれ。AIが記録の不備を見つけ、やり直しを促します。",
      },
      {
        title: "話しかけるだけで、集計ができる",
        body: "「直近3か月の亀裂はどこに多い？」と言葉で頼むだけで、AIが集計してグラフにします。",
      },
      {
        title: "専門家の話し合いを下支えする",
        body: "難しい事例では、その輪軸のこれまでの記録と似た事例をAIが自動でそろえます。専門家は資料集めに時間を取られず、判断に集中できます。",
      },
      {
        title: "使うほど、頼もしくなる",
        body: "専門家が出した結論を、AIが整理して知識として蓄えます。事例が増えるほど、判定の支えが確かになっていきます。",
      },
    ],
    note: "最後に合否を決めるのは、資格を持つ検査員です。AIはその判断を支える役に徹し、AIがどう判断したかの記録もすべて残します。",
  },
};

export const industries: ProjectSummary["industry"][] = ["鉄道", "通信", "金融", "行政", "その他"];

export function getProject(slug: string): ProjectSummary | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetails[slug];
}

export function getProjectHighlight(slug: string): ProjectHighlight | undefined {
  return projectHighlights[slug];
}
