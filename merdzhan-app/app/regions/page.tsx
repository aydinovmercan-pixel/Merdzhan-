import Navbar from "@/components/Navbar";
import Link from "next/link";

const REGIONS = [
  {
    name: "Добруджа",
    emoji: "🌾",
    provinces: "Добрич, Варна (западни части), Силистра",
    priceRange: "€420–€650/дка",
    rentYield: "7–9%",
    rating: 5,
    category: "Топ инвестиция",
    color: "#1b4332",
    bg: "#e8f5e9",
    description:
      "Добруджа е зърнената житница на България – най-плодородният регион с преобладаващо I-ва и II-ра категория земи. Черноземните почви с дълбок хумусен слой гарантират стабилни добиви. Тук е концентрирана над 30% от националното производство на пшеница и слънчоглед.",
    pros: [
      "Най-плодородни почви (чернозем)",
      "Развита агро-инфраструктура",
      "Активен наемен пазар",
      "Високи субсидии за площ",
      "Близост до пристанища (Варна, Констанца)",
    ],
    cons: [
      "Най-висока цена за дка",
      "Конкуренция от агрохолдинги",
      "Ограничена наличност",
    ],
    subsidy: "€220–€260/дка",
    soilType: "Чернозем, типичен чернозем",
    mainCrops: "Пшеница, слънчоглед, царевица, рапица",
    trend: "+6%/год",
  },
  {
    name: "Тракийска низина",
    emoji: "🌿",
    provinces: "Пловдив, Стара Загора, Хасково, Пазарджик",
    priceRange: "€350–€500/дка",
    rentYield: "6–8%",
    rating: 4,
    category: "Отличен избор",
    color: "#2d6a4f",
    bg: "#f0faf4",
    description:
      "Тракийската низина е вторият по значимост земеделски регион. Топлият климат с дълъг вегетационен период позволява отглеждането на широк спектър от култури – от зърнени до зеленчуци, трайни насаждения и лозя. Изключително разнообразен пазар.",
    pros: [
      "Разнообразни приложения (зеленчуци, лозя)",
      "Топъл климат – дълъг сезон",
      "Развита напоителна инфраструктура",
      "Добра транспортна достъпност",
    ],
    cons: [
      "По-голям риск от засушаване",
      "Разпокъсаност на имотите",
    ],
    subsidy: "€200–€240/дка",
    soilType: "Алувиални, смолници, канелени горски",
    mainCrops: "Лозя, зеленчуци, пшеница, тютюн",
    trend: "+5.5%/год",
  },
  {
    name: "Лудогорие",
    emoji: "🌳",
    provinces: "Разград, Търговище, Шумен",
    priceRange: "€280–€420/дка",
    rentYield: "5.5–7%",
    rating: 4,
    category: "Добра стойност",
    color: "#40916c",
    bg: "#f5fbf7",
    description:
      "Лудогорието предлага отлично съотношение цена/качество. Хълмистият терен с богати почви е подходящ за разнообразни земеделски практики. Регионът е привлекателен за инвеститори с ограничен бюджет, търсещи добра доходност.",
    pros: [
      "По-ниска входна цена",
      "Добра доходност",
      "По-малка конкуренция",
      "Развиващ се пазар",
    ],
    cons: [
      "Хълмист терен – не навсякъде",
      "По-малко наематели",
    ],
    subsidy: "€190–€210/дка",
    soilType: "Сиви горски, кафяви горски",
    mainCrops: "Пшеница, слънчоглед, слива",
    trend: "+5%/год",
  },
  {
    name: "Дунавска равнина",
    emoji: "🌊",
    provinces: "Плевен, Враца, Видин, Монтана, Ловеч",
    priceRange: "€250–€380/дка",
    rentYield: "5–6.5%",
    rating: 3,
    category: "Достъпен",
    color: "#52b788",
    bg: "#f7fcf9",
    description:
      "Дунавската равнина е идеална за инвеститори, търсещи достъпни цени с перспектива за ръст. Развитото животновъдство и зърнопроизводство осигуряват стабилно търсене за наем. Близостта до Дунав дава добри логистични предимства.",
    pros: [
      "Ниска входна цена",
      "Потенциал за поскъпване",
      "Достъп до вода (Дунав)",
      "Добра логистика",
    ],
    cons: [
      "По-ниска начална доходност",
      "По-малко развит пазар",
    ],
    subsidy: "€180–€200/дка",
    soilType: "Излужени черноземи, алувиални",
    mainCrops: "Зърнени, слънчоглед, захарно цвекло",
    trend: "+4.5%/год",
  },
  {
    name: "Черноморско крайбрежие",
    emoji: "🌊",
    provinces: "Бургас, Варна (крайбрежие)",
    priceRange: "€380–€600/дка",
    rentYield: "5–7%",
    rating: 3,
    category: "Диверсификация",
    color: "#0077b6",
    bg: "#e8f4fc",
    description:
      "Черноморският регион предлага уникална комбинация от земеделие и туристически потенциал. Лозята и овощните градини са особено ценени. Допълнителен потенциал за развитие на агро-туризъм.",
    pros: [
      "Двойна употреба – земеделие + туризъм",
      "Лозя с висока стойност",
      "Растящ интерес на инвеститорите",
    ],
    cons: [
      "По-висока цена",
      "Сезонен характер",
      "Ограничена земеделска площ",
    ],
    subsidy: "€170–€200/дка",
    soilType: "Смолници, рендзини, скелетни",
    mainCrops: "Лозя, плодове, зеленчуци",
    trend: "+7%/год",
  },
  {
    name: "Родопи / Планински",
    emoji: "⛰️",
    provinces: "Смолян, Кърджали, Велико Търново (планинска)",
    priceRange: "€80–€180/дка",
    rentYield: "4–6%",
    rating: 2,
    category: "Нишов пазар",
    color: "#74c69d",
    bg: "#f4fbf7",
    description:
      "Планинските региони предлагат много ниски цени на земята, подходящи за пасища и биологично земеделие. Субсидиите за пасища и биопроизводство компенсират по-ниската производителност. Подходящо за нишови стратегии.",
    pros: [
      "Много ниска входна цена",
      "Субсидии за пасища",
      "Биоземеделие потенциал",
      "Слаба конкуренция",
    ],
    cons: [
      "По-ниска доходност",
      "Труден терен",
      "Ограничена механизация",
    ],
    subsidy: "€80–€100/дка",
    soilType: "Кафяви горски, планинско-ливадни",
    mainCrops: "Пасища, малини, билки",
    trend: "+3%/год",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? "text-amber-400" : "text-gray-200"}>★</span>
      ))}
    </div>
  );
}

export default function RegionsPage() {
  return (
    <div className="min-h-screen" style={{ background: "#f7f5f0" }}>
      <Navbar />

      <div className="gradient-hero text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-green-200 text-sm mb-2">🗺️ Анализ</p>
          <h1 className="text-3xl font-bold mb-2">Регионален Пазарен Анализ</h1>
          <p className="text-green-100">Сравнение на ключовите региони за инвестиции в земеделска земя в България</p>
        </div>
      </div>

      {/* Quick compare table */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden mb-10" style={{ borderColor: "#e0ddd5" }}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "#f0faf4" }}>
                  <th className="text-left px-5 py-3 font-semibold text-gray-700">Регион</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Цена/дка</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Доходност</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Субсидия/дка</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Ръст/год</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-700">Рейтинг</th>
                </tr>
              </thead>
              <tbody>
                {REGIONS.map((r, i) => (
                  <tr key={r.name} style={{ background: i % 2 === 0 ? "white" : "#fafaf9" }}>
                    <td className="px-5 py-3 font-medium" style={{ color: r.color }}>
                      {r.emoji} {r.name}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{r.priceRange}</td>
                    <td className="px-4 py-3 font-medium text-green-700">{r.rentYield}</td>
                    <td className="px-4 py-3 text-amber-700">{r.subsidy}</td>
                    <td className="px-4 py-3 text-blue-700">{r.trend}</td>
                    <td className="px-4 py-3"><Stars count={r.rating} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Cards */}
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#1b4332" }}>Подробен анализ по региони</h2>
        <div className="space-y-6">
          {REGIONS.map((r) => (
            <div key={r.name} className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: "#e0ddd5" }}>
              <div className="p-6">
                <div className="flex flex-wrap items-start gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-3xl">{r.emoji}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold" style={{ color: r.color }}>{r.name}</h3>
                          <span className="text-xs px-2 py-0.5 rounded-full text-white" style={{ background: r.color }}>
                            {r.category}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">{r.provinces}</p>
                      </div>
                    </div>
                  </div>
                  <Stars count={r.rating} />
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-5">{r.description}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  {[
                    { label: "Цена/дка", value: r.priceRange, icon: "💰" },
                    { label: "Доходност", value: r.rentYield, icon: "📈" },
                    { label: "EU Субсидия", value: r.subsidy, icon: "🇪🇺" },
                    { label: "Поскъпване", value: r.trend, icon: "📊" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl p-3 text-center" style={{ background: r.bg }}>
                      <p className="text-lg">{stat.icon}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                      <p className="font-semibold text-sm mt-0.5" style={{ color: r.color }}>{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Предимства</p>
                    <ul className="space-y-1">
                      {r.pros.map((p) => (
                        <li key={p} className="text-sm flex items-start gap-2 text-gray-700">
                          <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>{p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Недостатъци</p>
                    <ul className="space-y-1">
                      {r.cons.map((c) => (
                        <li key={c} className="text-sm flex items-start gap-2 text-gray-700">
                          <span className="text-amber-500 mt-0.5 flex-shrink-0">!</span>{c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100 text-sm text-gray-600">
                  <div><span className="font-medium">Тип почва:</span> {r.soilType}</div>
                  <div><span className="font-medium">Основни култури:</span> {r.mainCrops}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Legal notes */}
        <div className="mt-10 bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: "#1b4332" }}>
            ⚖️ Правна Информация за Покупка на Земя
          </h2>
          <div className="grid sm:grid-cols-2 gap-6 text-sm text-gray-700">
            <div>
              <h3 className="font-semibold mb-2 text-gray-800">За български граждани и дружества</h3>
              <ul className="space-y-1.5">
                <li className="flex gap-2"><span className="text-green-600">✓</span> Свободна покупка без ограничения</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Нотариален акт и вписване в СВ</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Данък при придобиване: ~2–3%</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Нотариална такса: ~0.1–0.5%</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-gray-800">За чужденци и чуждестранни дружества</h3>
              <ul className="space-y-1.5">
                <li className="flex gap-2"><span className="text-blue-500">ℹ</span> Граждани на ЕС: свободна покупка от 2014г.</li>
                <li className="flex gap-2"><span className="text-blue-500">ℹ</span> Не-ЕС: трябва регистрация на BG дружество</li>
                <li className="flex gap-2"><span className="text-amber-500">!</span> Юридическо лице може да купува без ограничения</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> ЗСПЗЗ – основен регулаторен закон</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6 rounded-2xl p-6 text-white text-center"
          style={{ background: "linear-gradient(135deg, #1b4332, #2d6a4f)" }}>
          <h3 className="text-xl font-bold mb-2">Готови да инвестирате?</h3>
          <p className="text-green-100 mb-4 text-sm">
            Използвайте калкулатора за конкретни числа или питайте AI асистента
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/calculator"
              className="px-5 py-2.5 rounded-full font-medium text-sm transition-transform hover:scale-105"
              style={{ background: "#f0c040", color: "#1b4332" }}>
              📊 Калкулатор
            </Link>
            <Link href="/#assistant"
              className="px-5 py-2.5 rounded-full font-medium text-sm border-2 border-white/40 hover:bg-white/10 transition-colors">
              🤖 AI Асистент
            </Link>
            <Link href="/listings"
              className="px-5 py-2.5 rounded-full font-medium text-sm border-2 border-white/40 hover:bg-white/10 transition-colors">
              🏠 Имоти
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
