"use client";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useState } from "react";

const REGION_DATA: Record<string, { avgPrice: number; rentRate: number; appreciation: number; subsidy: number }> = {
  "Добруджа": { avgPrice: 535, rentRate: 0.082, appreciation: 0.06, subsidy: 245 },
  "Тракийска низина": { avgPrice: 425, rentRate: 0.075, appreciation: 0.055, subsidy: 220 },
  "Лудогорие": { avgPrice: 350, rentRate: 0.068, appreciation: 0.05, subsidy: 200 },
  "Дунавска равнина": { avgPrice: 315, rentRate: 0.059, appreciation: 0.045, subsidy: 190 },
  "Родопи / Планински": { avgPrice: 140, rentRate: 0.052, appreciation: 0.03, subsidy: 85 },
  "Черноморие": { avgPrice: 480, rentRate: 0.06, appreciation: 0.07, subsidy: 180 },
};

export default function CalculatorPage() {
  const [area, setArea] = useState(50);
  const [region, setRegion] = useState("Добруджа");
  const [budget, setBudget] = useState(25000);
  const [years, setYears] = useState(10);
  const [customPrice, setCustomPrice] = useState<number | "">("");

  const rd = REGION_DATA[region];
  const pricePerDka = customPrice !== "" ? Number(customPrice) : rd.avgPrice;
  const totalCost = area * pricePerDka;
  const annualRent = area * pricePerDka * rd.rentRate;
  const annualSubsidy = area * rd.subsidy;
  const totalAnnual = annualRent + annualSubsidy;
  const grossYield = (totalAnnual / totalCost) * 100;
  const netYield = grossYield - 1.2; // rough taxes/maintenance
  const roi5 = totalAnnual * 5 + totalCost * Math.pow(1 + rd.appreciation, 5) - totalCost;
  const roi10 = totalAnnual * 10 + totalCost * Math.pow(1 + rd.appreciation, 10) - totalCost;
  const payback = totalCost / totalAnnual;
  const canAfford = budget >= totalCost;
  const deficit = totalCost - budget;

  const fmt = (n: number) => Math.round(n).toLocaleString("bg-BG");

  return (
    <div className="min-h-screen" style={{ background: "#f7f5f0" }}>
      <Navbar />

      <div className="gradient-hero text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-green-200 text-sm mb-2">📊 Инструменти</p>
          <h1 className="text-3xl font-bold mb-2">Калкулатор за Доходност</h1>
          <p className="text-green-100">Изчислете очакваната възвращаемост от вашата инвестиция в земеделска земя</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-5 gap-8">

          {/* Inputs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
              <h2 className="font-bold text-lg mb-5" style={{ color: "#1b4332" }}>⚙️ Параметри</h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Площ (декари)
                  </label>
                  <input
                    type="number" min={1} max={5000} value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    style={{ borderColor: "#e5e7eb" }}
                  />
                  <input type="range" min={1} max={500} value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full mt-2 accent-green-600" />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>1 дка</span><span>500 дка</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Регион</label>
                  <select value={region} onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    style={{ borderColor: "#e5e7eb" }}>
                    {Object.keys(REGION_DATA).map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Цена/дка (€) – <span className="text-gray-400 font-normal">пазарна: €{rd.avgPrice}</span>
                  </label>
                  <input
                    type="number" min={50} max={5000}
                    placeholder={`${rd.avgPrice} (пазарна)`}
                    value={customPrice}
                    onChange={(e) => setCustomPrice(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    style={{ borderColor: "#e5e7eb" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Вашият бюджет (€)
                  </label>
                  <input
                    type="number" min={1000} value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    style={{ borderColor: "#e5e7eb" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Хоризонт (години): <strong>{years}г</strong>
                  </label>
                  <input type="range" min={1} max={30} value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full accent-green-600" />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>1г</span><span>30г</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Assumptions */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border text-sm" style={{ borderColor: "#e0ddd5" }}>
              <h3 className="font-semibold mb-3 text-gray-700">📌 Приети стойности за {region}</h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Доходност от рента:</span>
                  <span className="font-medium text-green-700">{(rd.rentRate * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Поскъпване/год:</span>
                  <span className="font-medium text-green-700">{(rd.appreciation * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between">
                  <span>EU субсидия/дка:</span>
                  <span className="font-medium" style={{ color: "#c9920a" }}>€{rd.subsidy}</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">* Стойностите са приблизителни средни за региона.</p>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3 space-y-5">

            {/* Budget check */}
            <div className={`rounded-2xl p-5 ${canAfford ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"} border`}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{canAfford ? "✅" : "⚠️"}</span>
                <div>
                  <p className="font-semibold" style={{ color: canAfford ? "#1b4332" : "#92400e" }}>
                    {canAfford
                      ? `Бюджетът ви покрива инвестицията (+€${fmt(budget - totalCost)} остатък)`
                      : `Необходими са още €${fmt(deficit)} спрямо бюджета ви`}
                  </p>
                  <p className="text-sm mt-0.5" style={{ color: canAfford ? "#2d6a4f" : "#b45309" }}>
                    Обща инвестиция: €{fmt(totalCost)} | Бюджет: €{fmt(budget)}
                  </p>
                </div>
              </div>
            </div>

            {/* Key numbers */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Обща инвестиция", value: `€${fmt(totalCost)}`, sub: `${area} дка × €${pricePerDka}/дка`, color: "#1b4332" },
                { label: "Годишен приход", value: `€${fmt(totalAnnual)}`, sub: `Рента + Субсидия`, color: "#2d6a4f" },
                { label: "Брутна доходност", value: `${grossYield.toFixed(1)}%`, sub: `Нетна ≈ ${netYield.toFixed(1)}%`, color: "#40916c" },
                { label: "Период на изплащане", value: `${payback.toFixed(1)} г.`, sub: `само от приход`, color: "#c9920a" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-2xl p-5 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
                  <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                  <p className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Annual Breakdown */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1b4332" }}>📋 Годишен Приход (разбивка)</h3>
              <div className="space-y-3">
                {[
                  { label: "Приход от рента", value: annualRent, color: "#2d6a4f", pct: (annualRent / totalAnnual) * 100 },
                  { label: "EU Субсидии (ДФЗ)", value: annualSubsidy, color: "#c9920a", pct: (annualSubsidy / totalAnnual) * 100 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{item.label}</span>
                      <span className="font-medium">€{fmt(item.value)} / год</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${item.pct}%`, background: item.color }} />
                    </div>
                  </div>
                ))}
                <div className="pt-3 border-t flex justify-between font-semibold">
                  <span>Общо / година</span>
                  <span style={{ color: "#2d6a4f" }}>€{fmt(totalAnnual)}</span>
                </div>
              </div>
            </div>

            {/* ROI projections */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
              <h3 className="font-bold mb-4" style={{ color: "#1b4332" }}>📈 Прогноза за {years} години</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "5 години", value: roi5, pct: (roi5 / totalCost) * 100 },
                  { label: "10 години", value: roi10, pct: (roi10 / totalCost) * 100 },
                  { label: `${years} години`, value: totalAnnual * years + totalCost * Math.pow(1 + rd.appreciation, years) - totalCost, pct: ((totalAnnual * years + totalCost * Math.pow(1 + rd.appreciation, years) - totalCost) / totalCost) * 100 },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl p-4 text-center" style={{ background: "#f0faf4" }}>
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="font-bold text-lg" style={{ color: "#2d6a4f" }}>€{fmt(item.value)}</p>
                    <p className="text-xs text-green-600 mt-0.5">+{item.pct.toFixed(0)}% ROI</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                * Проекцията включва натрупан приход от рента + субсидии и оценено поскъпване на земята ({(rd.appreciation * 100).toFixed(1)}%/год).
              </p>
            </div>

            {/* CTA */}
            <div className="rounded-2xl p-5 flex items-center justify-between gap-4"
              style={{ background: "linear-gradient(135deg, #1b4332, #2d6a4f)", color: "white" }}>
              <div>
                <p className="font-semibold">Имате въпроси за резултатите?</p>
                <p className="text-green-200 text-sm">Питайте AI асистента за повече детайли</p>
              </div>
              <Link href="/#assistant"
                className="px-4 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-transform hover:scale-105"
                style={{ background: "#f0c040", color: "#1b4332" }}>
                Питай AI →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
