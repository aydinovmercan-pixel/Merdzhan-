import Navbar from "@/components/Navbar";
import Link from "next/link";

const LISTINGS = [
  {
    id: 1, title: "Нива I-ва категория", region: "Добруджа", municipality: "Генерал Тошево",
    area: 85, price: 52000, pricePerDka: 612, category: "I", type: "нива",
    features: ["Напоявана", "Асфалтиран достъп", "Регулярна форма"],
    yield: "8.2%", subsidy: "≈ €245/дка",
  },
  {
    id: 2, title: "Земеделска земя за рента", region: "Тракийска низина", municipality: "Пазарджик",
    area: 120, price: 54000, pricePerDka: 450, category: "II", type: "нива",
    features: ["Дълготраен наемател", "Равен терен", "Воден достъп"],
    yield: "7.5%", subsidy: "≈ €220/дка",
  },
  {
    id: 3, title: "Лозе с Регулация", region: "Тракийска низина", municipality: "Асеновград",
    area: 12, price: 19200, pricePerDka: 1600, category: "II", type: "лозе",
    features: ["Гравитачно напояване", "Стари лозя", "Живописен район"],
    yield: "6.1%", subsidy: "≈ €340/дка",
  },
  {
    id: 4, title: "Обработваема земя пакет", region: "Лудогорие", municipality: "Разград",
    area: 200, price: 68000, pricePerDka: 340, category: "II-III", type: "нива",
    features: ["Пакет от 4 имота", "Активен наем", "Добра инфраструктура"],
    yield: "6.8%", subsidy: "≈ €200/дка",
  },
  {
    id: 5, title: "Пасище Родопски пред.", region: "Родопи", municipality: "Смолян",
    area: 450, price: 49500, pricePerDka: 110, category: "IV", type: "пасище",
    features: ["Планински район", "Субсидия за пасища", "Екологичен потенциал"],
    yield: "5.2%", subsidy: "≈ €85/дка",
  },
  {
    id: 6, title: "Нива Дунавска равнина", region: "Дунавска равнина", municipality: "Плевен",
    area: 55, price: 16500, pricePerDka: 300, category: "III", type: "нива",
    features: ["Близо до Плевен", "Добра логистика", "Налични купувачи"],
    yield: "5.9%", subsidy: "≈ №190/дка",
  },
];

const TYPE_COLORS: Record<string, string> = {
  "нива": "#2d6a4f",
  "лозе": "#7b3f94",
  "пасище": "#c9920a",
};

function Badge({ text, color }: { text: string; color: string }) {
  return (
    <span className="text-xs px-2.5 py-1 rounded-full text-white font-medium" style={{ background: color }}>
      {text}
    </span>
  );
}

export default function ListingsPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f7f5f0" }}>
      <Navbar />

      {/* Header */}
      <div className="gradient-hero text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-green-200 text-sm mb-2">🏠 Имоти</p>
          <h1 className="text-3xl font-bold mb-2">Земеделски Имоти в България</h1>
          <p className="text-green-100">Актуални обяви за ниви, лозя, пасища и трайни насаждения</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b px-4 py-4 sticky top-16 z-40">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3 items-center">
          <span className="text-sm font-medium text-gray-600">Филтри:</span>
          {["Всички", "Ниви", "Лозя", "Пасища", "До €50 000", "Над 100 дка"].map((f) => (
            <button key={f}
              className="px-4 py-1.5 rounded-full text-sm border transition-colors hover:bg-green-50 hover:border-green-400 text-gray-600"
              style={{ borderColor: "#d1d5db" }}>
              {f}
            </button>
          ))}
          <div className="ml-auto text-sm text-gray-400">{LISTINGS.length} обяви</div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LISTINGS.map((l) => (
            <div key={l.id} className="land-card bg-white rounded-2xl overflow-hidden shadow-sm border"
              style={{ borderColor: "#e0ddd5" }}>
              {/* Placeholder image */}
              <div className="h-40 flex items-center justify-center relative"
                style={{ background: "linear-gradient(135deg, #c8e6c9, #a5d6a7)" }}>
                <span className="text-5xl opacity-60">
                  {l.type === "нива" ? "🌾" : l.type === "лозе" ? "🍇" : "🌿"}
                </span>
                <div className="absolute top-3 left-3">
                  <Badge text={l.type.toUpperCase()} color={TYPE_COLORS[l.type] ?? "#666"} />
                </div>
                <div className="absolute top-3 right-3 bg-white/90 rounded-lg px-2 py-1">
                  <span className="text-xs font-bold text-gray-700">Кат. {l.category}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg mb-1" style={{ color: "#1b4332" }}>{l.title}</h3>
                <p className="text-sm text-gray-500 mb-3">📍 {l.region}, {l.municipality}</p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-xl p-3 text-center" style={{ background: "#f0faf4" }}>
                    <p className="text-xs text-gray-500">Площ</p>
                    <p className="font-bold text-gray-800">{l.area} дка</p>
                  </div>
                  <div className="rounded-xl p-3 text-center" style={{ background: "#f0faf4" }}>
                    <p className="text-xs text-gray-500">Цена/дка</p>
                    <p className="font-bold" style={{ color: "#2d6a4f" }}>€{l.pricePerDka}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Обща цена</p>
                    <p className="font-bold text-xl" style={{ color: "#1b4332" }}>€{l.price.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Доходност</p>
                    <p className="font-semibold text-green-600">{l.yield}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {l.features.map((f) => (
                    <span key={f} className="text-xs px-2 py-1 rounded-lg bg-gray-100 text-gray-600">{f}</span>
                  ))}
                </div>

                <div className="flex items-center gap-2 p-3 rounded-xl mb-4"
                  style={{ background: "#fffbeb", border: "1px solid #fef3c7" }}>
                  <span>🇪🇺</span>
                  <span className="text-xs text-amber-700">Субсидия: {l.subsidy}</span>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white transition-opacity hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #2d6a4f, #40916c)" }}>
                    Виж детайли
                  </button>
                  <button className="w-10 h-10 rounded-xl border flex items-center justify-center transition-colors hover:bg-gray-50"
                    style={{ borderColor: "#e5e7eb" }}>
                    🔖
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info box */}
        <div className="mt-10 p-6 rounded-2xl border" style={{ background: "#e8f5e9", borderColor: "#a8d5b5" }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <span className="text-3xl">🤖</span>
            <div className="flex-1">
              <h3 className="font-bold text-lg" style={{ color: "#1b4332" }}>
                Не намирате подходящ имот?
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                Попитайте нашия AI асистент за конкретен регион, бюджет или тип земя и ще получите персонализиран анализ.
              </p>
            </div>
            <Link href="/#assistant"
              className="px-5 py-2.5 rounded-full text-white font-medium text-sm whitespace-nowrap transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #2d6a4f, #40916c)" }}>
              Питай AI →
            </Link>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 mt-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm">Обявите са с илюстративна цел. Цените са приблизителни и варират по пазарни условия.</p>
        </div>
      </footer>
    </div>
  );
}
