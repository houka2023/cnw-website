"use client";

import { useState } from "react";

const results = {
  通信: [
    "某通信大手向け伝送路予実管理システム (Windows, Oracle, Java, JSP, PL/SQL)",
    "某通信大手向け設備使用実績管理システム (Windows, Oracle, Java, JSP, PL/SQL)",
    "某通信大手向け伝送路警報システム (C/C++, Unix)",
    "某通信大手向けNEOシステム (Windows, Unix, Oracle, Pro C, PL/SQL)",
    "某通信大手向けSPIRITポーティング（AIX版）(Unix, Oracle, C/C++, PL/SQL)",
    "某通信大手向けSGツール開発 (Unix, Oracle, C/C++, PL/SQL)",
    "某通信大手向けプリペイドカード総合管理システム (Windows, Unix, Oracle, Pro C, Tippler)",
    "某通信大手向けGESSシステム (Windows, Oracle, VB 6.0, PL/SQL)",
    "某通信大手向け携帯電話メーラー開発（中国向け）(Linux, C/C++)",
    "某通信大手向け局舎・伝送路地図情報管理システム (Windows, Oracle, VC++ 6.0, 数値地図)",
    "某通信大手向けNETSシステム (Windows, Oracle, VB 6.0, PL/SQL)",
    "某通信大手向け次期携帯通信テストツール開発 (Unix, C/C++)",
    "某大手向けFellowShipデモ(IPv6)システム (Linux, Windows, PostgreSQL, C/C++, Java)",
    "某大手テレビ報道支援システム (Windows, Oracle, C#, Spread 7.0J, ActiveReports)",
    "某通信会社向け次期基盤開発 (OSM-UIM, Java, PL/SQL)",
    "某旅行会社券簿・行程予約管理 (Windows, Oracle, C#)",
  ],
  金融: [
    "某地方銀行向け融資稟議システム (Windows, Oracle, C#, PL/SQL)",
    "某信金組合向け自己査定システム (Windows, Oracle, VC++ 6.0, VB 6.0, PB)",
    "某信金組合向け格付けシステム (Windows, Oracle, VC++ 6.0, VB 6.0, PB)",
    "某銀行向け投信窓売システム (Unix, Oracle, C/C++)",
    "農中資金総合管理システム (Unix, Oracle, C)",
    "某JAシステム資金管理システム (Unix, COBOL)",
    "某銀行テレホンバンキングシステム (Unix, Windows, C/C++, VB 4.0)",
    "某証券会社向け同業者管理システム (Windows, Oracle, VC 5.0)",
    "某銀行向け次期勘定系システム (Unix, Oracle, C/C++)",
    "某銀行向けFACTシステム (Windows, VB5.0)",
    "電子現金の利用者登録・ICカード発行システム (Windows, VC 5.0, VB5.0)",
    "某銀行向け融資支援システム開発 (Windows, SQLServer, C#)",
  ],
  行政: [
    "某県庁向け総合文書管理 (Windows, Oracle, VB.NET)",
    "某市役所向け行政管理ICカード (Windows, Java)",
    "某市役所人事・医療システム (Windows, Oracle, VC++ 6.0)",
    "電子政府・電子申請（電子申請通信管理・審査共通業務支援）(Windows, Solaris, Oracle, Java)",
    "JICSAPシステム 電子パスポート・電子カルテ・電子マネー (Windows, Java, VC++6.0)",
    "国民健康保険連合会向けOCRシステム (Windows, Unix, Oracle, VB 5.0, VC 5.0, Pro C)",
    "某市役所向け給与計算パッケージ (Windows, Unix, PB, VC++6.0, COBOL)",
    "某県庁向け農地管理システム (Windows, Java, ArcIMS3.1)",
    "地方整備局向けシステム開発 (Windows, Oracle, C#)",
  ],
  その他: [
    "某大手向け物流管理システム(RFID) (Windows, SQLServer, VC++6.0, Borland C)",
    "某薬品会社向け物流管理システム (Windows, Oracle, VB6.0)",
    "三次元住宅設計システム（DigiD）(Windows, VC++6.0)",
    "H-CAD工場連動システム (Windows, VC++5.0)",
    "CM放送管理システム (Windows, VC++ 5.0)",
    "英検システム (Windows, Oracle, Java, Flash)",
    "不正アクセス防止システム (Unix, C/C++)",
    "原本保守システム（TCAB）(Windows, Java, VC++ 6.0, Notes 4.5)",
    "プリンタセキュリティシステム (Windows, Visual Studio(C++), PostgreSQL)",
    "電子透かしシステム (Windows, VC++6.0)",
  ],
};

type Category = keyof typeof results;

export default function Results() {
  const [activeTab, setActiveTab] = useState<Category>("通信");
  const categories = Object.keys(results) as Category[];

  return (
    <section id="results" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-medium tracking-[0.2em] uppercase">
            Track Record
          </span>
          <h2 className="text-blue-950 text-3xl md:text-4xl font-bold mt-2 mb-6">
            開発実績
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto mb-6" />
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            1996年の創業以来、通信・金融・行政・製造業など多分野にわたる豊富なシステム開発実績を持ちます。
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { num: "29", unit: "年", label: "創業年数" },
            { num: "40+", unit: "件", label: "プロジェクト実績" },
            { num: "4", unit: "分野", label: "対応業界" },
            { num: "2", unit: "拠点", label: "日中オフィス" },
          ].map((stat) => (
            <div key={stat.label} className="text-center bg-blue-50 rounded-2xl p-6">
              <div className="text-blue-800 text-4xl font-bold">
                {stat.num}
                <span className="text-xl">{stat.unit}</span>
              </div>
              <div className="text-slate-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === cat
                  ? "bg-blue-700 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 md:p-8">
          <ul className="space-y-3">
            {results[activeTab].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
