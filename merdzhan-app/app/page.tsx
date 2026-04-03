import Link from "next/link";
import Navbar from "@/components/Navbar";
import ChatAssistant from "@/components/ChatAssistant";

const FEATURES = [
  { icon: "🤖", title: "AI Асистент", desc: "Задавайте въпроси за пазара, цените и правните изисквания – получавайте отговори мигновено." },
  { icon: "🛰️", title: "Анализ на Снимки", desc: "Качете сателитна снимка или PDF документ – AI ще оцени земята, почвата и инвестиционния потенциал.", href: "/analyze" },
  { icon: "🗺️", title: "Регионален Анализ", desc: "Сравнете потенциала на различните региони: Добруджа, Тракия, Лудогорие и повече.", href: "/regions" },
  { icon: "📊", title: "Калкулатор", desc: "Изчислете очакваната доходност от рента, субсидии и поскъпване на земята.", href: "/calculator" },
  { icon: "📋", title: "Имоти", desc: "Разгледайте обяви за земеделски земи от цяла България с ключови данни.", href: "/listings" },
];

const STATS = [
  { value: "2.8М", label: "декара продадени" },
  { value: "€380", label: "средна цена/дка" },
  { value: "5–8%", label: "годишна доходност" },
  { value: "28", label: "региона покрити" },
];

const REGIONS = [
  { name: "Добруджа", price: "€420–€650/дка", yield: "7–9%", badge: "Топ Избор", color: "#2d6a4f" },
  { name: "Тракийска низина", price: "€350–€500/дка", yield: "6–8%", badge: "Популярен", color: "#40916c" },
  { name: "Лудогорие", price: "€280–€420/дка", yield: "5–7%", badge: "Добра стойност", color: "#52b788" },
  { name: "Дунавска равнина", price: "€250–€380/дка", yield: "5–7%", badge: "Достъпен", color: "#74c69d" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero text-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-6"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                AI-powered платформа за земеделски инвестиции
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-5">
                Инвестирайте умно в<br />
                <span style={{ color: "#f0c040" }}>Български Земи</span>
              </h1>
              <p className="text-green-100 text-lg mb-8 leading-relaxed">
                Платформата за малки и средни инвеститори, която комбинира AI анализ,
                пазарни данни и правна информация за земеделски имоти в България.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#assistant"
                  className="px-6 py-3 rounded-full font-semibold transition-transform hover:scale-105"
                  style={{ background: "#f0c040", color: "#1b4332" }}>
                  Питай AI Асистента →
                </Link>
                <Link href="/listings"
                  className="px-6 py-3 rounded-full font-semibold border-2 border-white/40 hover:bg-white/10 transition-colors">
                  Разгледай Имоти
                </Link>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="rounded-2xl p-5 text-center"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>
                  <p className="text-3xl font-bold" style={{ color: "#f0c040" }}>{s.value}</p>
                  <p className="text-green-100 text-sm mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Stats */}
      <section className="md:hidden py-6 px-4 bg-white">
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-xl p-4 text-center border" style={{ borderColor: "#e0ddd5" }}>
              <p className="text-2xl font-bold" style={{ color: "#2d6a4f" }}>{s.value}</p>
              <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2" style={{ color: "#1b4332" }}>
            Всичко необходимо за умна инвестиция
          </h2>
          <p className="text-center text-gray-500 mb-10">Един инструмент – всички данни</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => {
              const inner = (
                <div className="p-6 rounded-2xl border hover:shadow-lg transition-shadow h-full"
                  style={{ borderColor: "#e8f5e9", background: "#f9fdfb" }}>
                  <div className="text-4xl mb-3">{f.icon}</div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: "#1b4332" }}>{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                  {f.href && <p className="text-green-600 text-sm mt-3 font-medium">Отвори →</p>}
                </div>
              );
              return f.href
                ? <Link key={f.title} href={f.href}>{inner}</Link>
                : <div key={f.title}>{inner}</div>;
            })}
          </div>
        </div>
      </section>

      {/* Regions Preview */}
      <section className="py-16 px-4" style={{ background: "#f7f5f0" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold" style={{ color: "#1b4332" }}>Топ Региони за Инвестиции</h2>
              <p className="text-gray-500 mt-1">Актуални цени и доходност по региони</p>
            </div>
            <Link href="/regions" className="hidden sm:block px-4 py-2 rounded-full text-sm font-medium border transition-colors hover:bg-green-50"
              style={{ borderColor: "#2d6a4f", color: "#2d6a4f" }}>
              Всички региони →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGIONS.map((r) => (
              <div key={r.name} className="land-card bg-white rounded-2xl p-5 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg" style={{ color: "#1b4332" }}>{r.name}</h3>
                  <span className="text-xs px-2 py-1 rounded-full text-white" style={{ background: r.color }}>
                    {r.badge}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-1">Цена</p>
                <p className="font-semibold text-gray-800 mb-3">{r.price}</p>
                <p className="text-sm text-gray-500 mb-1">Доходност от рента</p>
                <p className="font-semibold" style={{ color: "#2d6a4f" }}>{r.yield}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analyze CTA */}
      <section className="py-14 px-4" style={{ background: "#1b4332" }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-4"
              style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>
              🛰️ НОВО – Сателитен AI Анализ
            </div>
            <h2 className="text-2xl font-bold mb-3">Анализирайте всеки имот преди да купите</h2>
            <p className="text-green-200 leading-relaxed mb-5">
              Качете сателитна снимка или PDF документ и получете мигновена AI оценка –
              тип почва, качество, рискове от ерозия, достъп, кадастрални данни и инвестиционен потенциал.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              {["📸 Сателитни снимки", "📄 PDF актове", "🗺️ Кадастрални карти", "✈️ Дронни снимки"].map((t) => (
                <span key={t} className="px-3 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0">
            <Link href="/analyze"
              className="block px-8 py-4 rounded-2xl font-bold text-lg transition-transform hover:scale-105 text-center"
              style={{ background: "#f0c040", color: "#1b4332" }}>
              🛰️ Анализирай Имот
            </Link>
          </div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section id="assistant" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm mb-5"
                style={{ background: "#e8f5e9", color: "#2d6a4f" }}>
                🤖 Powered by Claude AI
              </div>
              <h2 className="text-3xl font-bold mb-4" style={{ color: "#1b4332" }}>
                Вашият личен<br />Инвестиционен Съветник
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Задайте всеки въпрос за инвестиции в земеделски земи в България –
                от правни изисквания до пазарни тенденции и изчисляване на доходност.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Отговори на български и английски",
                  "Актуална информация за пазарни цени",
                  "Помощ с EU субсидии и ДФЗ",
                  "Правни съвети и процедури",
                  "Сравнение на инвестиционни опции",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white flex-shrink-0"
                      style={{ background: "#2d6a4f" }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/calculator"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-medium text-white transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #c9920a, #f0c040)" }}>
                📊 Изчисли Доходност
              </Link>
            </div>
            <div>
              <ChatAssistant />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Готови да инвестирате?</h2>
          <p className="text-green-100 mb-8 text-lg">
            Разгледайте актуалните обяви за земеделски земи или използвайте калкулатора за доходност.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/listings"
              className="px-6 py-3 rounded-full font-semibold transition-transform hover:scale-105"
              style={{ background: "#f0c040", color: "#1b4332" }}>
              Разгледай Имоти
            </Link>
            <Link href="/calculator"
              className="px-6 py-3 rounded-full font-semibold border-2 border-white/40 hover:bg-white/10 transition-colors">
              Калкулатор за доходност
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌾</span>
            <span className="text-white font-bold">АгроИнвест<span style={{ color: "#f0c040" }}>БГ</span></span>
          </div>
          <p className="text-sm text-center">
            Информацията е с образователна цел. Консултирайте се с лицензиран брокер преди инвестиция.
          </p>
          <p className="text-sm">© 2024 АгроИнвестБГ</p>
        </div>
      </footer>
    </div>
  );
}
