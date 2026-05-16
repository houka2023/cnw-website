const contactItems = [
  {
    icon: "✉",
    label: "メール",
    value: "zhao@cnw-grp.com",
    href: "mailto:zhao@cnw-grp.com",
  },
  {
    icon: "📍",
    label: "所在地",
    value: "〒179-0075\n東京都練馬区高松１－３１－１２",
    href: null,
  },
  {
    icon: "🌐",
    label: "杭州支社",
    value: "www.hzlssd.com",
    href: "http://www.hzlssd.com",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 text-sm font-medium tracking-[0.2em] uppercase">
            Contact
          </span>
          <h2 className="text-blue-950 text-3xl md:text-4xl font-bold mt-2 mb-6">
            お問い合わせ
          </h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto mb-6" />
          <p className="text-slate-500 text-sm">
            お見積もり・ご相談・採用応募はお気軽にご連絡ください
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactItems.map((item) => (
            <div key={item.label} className="bg-blue-50 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">{item.icon}</span>
              </div>
              <div className="text-blue-950 font-semibold mb-2">{item.label}</div>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-blue-600 hover:text-blue-800 text-sm transition-colors"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-slate-600 text-sm whitespace-pre-line">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="text-center bg-blue-950 rounded-2xl p-10">
          <h3 className="text-white text-xl font-bold mb-3">メールでのお問い合わせ</h3>
          <p className="text-blue-200 text-sm mb-6 max-w-md mx-auto leading-relaxed">
            ご質問・お見積もり依頼・採用応募など、どうぞお気軽にメールにてご連絡ください。
          </p>
          <a
            href="mailto:zhao@cnw-grp.com?subject=お問い合わせ"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-500 hover:bg-blue-400 text-white font-medium rounded-full transition-colors duration-200"
          >
            <span>✉</span>
            メールで問い合わせる
          </a>
        </div>
      </div>
    </section>
  );
}
