const footerLinks = [
  { href: "#about", label: "会社概要" },
  { href: "#services", label: "事業内容" },
  { href: "#results", label: "実績" },
  { href: "#company", label: "グループ情報" },
  { href: "#career", label: "採用情報" },
  { href: "#contact", label: "お問い合わせ" },
];

export default function Footer() {
  return (
    <footer className="bg-blue-950 border-t border-blue-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          <div>
            <div className="text-white font-bold mb-1">株式会社チャイナネットワーク</div>
            <div className="text-blue-400 text-xs">China Network Co., Ltd.</div>
            <div className="text-blue-500 text-xs mt-2">
              〒179-0075 東京都練馬区高松１－３１－１２
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-blue-400 hover:text-white text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-blue-900 pt-8 text-center">
          <p className="text-blue-600 text-xs">
            © 1996–2025 CNW-GRP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
