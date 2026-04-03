"use client";
import Navbar from "@/components/Navbar";
import { useState, useRef, useCallback } from "react";
import Link from "next/link";

type AnalysisResult = {
  analysis: string;
  fileName: string;
  fileType: "pdf" | "image";
};

const EXAMPLE_QUESTIONS = [
  "Каква е категорията на земята и подходяща ли е за зърнени култури?",
  "Вижда ли се ерозия или проблеми с дренажа?",
  "Какъв е инвестиционният потенциал на този имот?",
  "Провери дали документът съдържа тежести или ограничения.",
  "Изчисли примерна доходност от рента за тази площ.",
];

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    setError(null);
    setResult(null);

    const maxMB = f.type === "application/pdf" ? 32 : 20;
    if (f.size > maxMB * 1024 * 1024) {
      setError(`Файлът е прекалено голям. Максимум ${maxMB}MB.`);
      return;
    }

    setFile(f);

    if (f.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target?.result as string);
      reader.readAsDataURL(f);
    } else {
      setPreview(null);
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("question", question);

      const res = await fetch("/api/analyze", { method: "POST", body: fd });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error ?? "Грешка при анализа.");
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Неочаквана грешка. Опитайте отново.");
    } finally {
      setLoading(false);
    }
  }

  function formatAnalysis(text: string) {
    return text.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return <p key={i} className="font-bold text-green-900 mt-4 mb-1">{line.slice(2, -2)}</p>;
      }
      if (/^\*\*(.+)\*\*/.test(line)) {
        return <p key={i} className="font-semibold text-gray-800 mt-3 mb-1"
          dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }} />;
      }
      if (line.startsWith("- ") || line.startsWith("• ")) {
        return <li key={i} className="ml-4 text-gray-700 text-sm leading-relaxed list-disc">{line.slice(2)}</li>;
      }
      if (line.startsWith("#")) {
        return <h3 key={i} className="font-bold text-lg text-green-900 mt-5 mb-2">{line.replace(/^#+\s*/, "")}</h3>;
      }
      if (line.trim() === "") return <div key={i} className="h-1" />;
      return <p key={i} className="text-gray-700 text-sm leading-relaxed">{line}</p>;
    });
  }

  return (
    <div className="min-h-screen" style={{ background: "#f7f5f0" }}>
      <Navbar />

      {/* Hero */}
      <div className="gradient-hero text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <p className="text-green-200 text-sm mb-2">🛰️ AI Анализ</p>
          <h1 className="text-3xl font-bold mb-2">Анализ на Земеделски Имоти</h1>
          <p className="text-green-100 max-w-2xl">
            Качете сателитна снимка или PDF документ (скица, нотариален акт, оценка) –
            AI ще анализира имота и ще ви даде подробна инвестиционна оценка.
          </p>
        </div>
      </div>

      {/* Capabilities */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: "🛰️", title: "Сателитни снимки", desc: "Google Maps Export, Sentinel, Maxar, дронни снимки – JPG, PNG, WebP до 20MB" },
            { icon: "📄", title: "PDF Документи", desc: "Нотариални актове, скици, оценки, кадастрални карти – до 32MB" },
            { icon: "🗺️", title: "Кадастрални карти", desc: "Снимки от КАИС, скрийншоти от кадастрална карта на АГКК" },
          ].map((c) => (
            <div key={c.title} className="bg-white rounded-2xl p-4 shadow-sm border flex gap-3" style={{ borderColor: "#e0ddd5" }}>
              <span className="text-2xl">{c.icon}</span>
              <div>
                <p className="font-semibold text-sm" style={{ color: "#1b4332" }}>{c.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Upload Panel */}
          <div className="space-y-5">
            {/* Drop zone */}
            <div
              onClick={() => inputRef.current?.click()}
              onDrop={onDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              className="rounded-2xl border-2 border-dashed cursor-pointer transition-all p-8 text-center"
              style={{
                borderColor: dragOver ? "#2d6a4f" : file ? "#40916c" : "#c5d5cb",
                background: dragOver ? "#e8f5e9" : file ? "#f0faf4" : "white",
              }}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,application/pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />

              {file ? (
                <div>
                  {preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={preview} alt="preview" className="max-h-52 mx-auto rounded-xl object-cover mb-3 shadow" />
                  ) : (
                    <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-3 text-3xl"
                      style={{ background: "#fff3e0" }}>📄</div>
                  )}
                  <p className="font-semibold text-green-800">{file.name}</p>
                  <p className="text-sm text-gray-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); setResult(null); }}
                    className="mt-3 text-xs text-red-500 hover:underline"
                  >
                    Премахни файл
                  </button>
                </div>
              ) : (
                <div>
                  <div className="text-5xl mb-3">📁</div>
                  <p className="font-semibold text-gray-700">Плъзнете или кликнете за качване</p>
                  <p className="text-sm text-gray-400 mt-1">JPG · PNG · WebP · PDF</p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "#e8f5e9", color: "#2d6a4f" }}>🛰️ Сателитни</span>
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "#fff3e0", color: "#c9920a" }}>📄 PDF актове</span>
                    <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: "#e3f2fd", color: "#0077b6" }}>🗺️ Кадастър</span>
                  </div>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl p-4 border" style={{ background: "#fef2f2", borderColor: "#fecaca" }}>
                <p className="text-red-700 text-sm">⚠️ {error}</p>
              </div>
            )}

            {/* Question */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border" style={{ borderColor: "#e0ddd5" }}>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Допълнителен въпрос <span className="font-normal text-gray-400">(по желание)</span>
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Напр. Каква е категорията на земята?"
                rows={3}
                className="w-full px-4 py-3 border rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
                style={{ borderColor: "#e5e7eb" }}
              />
              <div className="mt-3">
                <p className="text-xs text-gray-400 mb-2">Бързи въпроси:</p>
                <div className="flex flex-wrap gap-1.5">
                  {EXAMPLE_QUESTIONS.map((q) => (
                    <button key={q} onClick={() => setQuestion(q)}
                      className="text-xs px-2.5 py-1 rounded-full border transition-colors hover:bg-green-50 hover:border-green-400 text-gray-600"
                      style={{ borderColor: "#e5e7eb" }}>
                      {q.length > 45 ? q.slice(0, 45) + "…" : q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Analyze button */}
            <button
              onClick={analyze}
              disabled={!file || loading}
              className="w-full py-4 rounded-2xl font-bold text-lg text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-98"
              style={{ background: "linear-gradient(135deg, #1b4332, #2d6a4f, #40916c)" }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Анализирам...
                </span>
              ) : (
                "🛰️ Стартирай AI Анализ"
              )}
            </button>

            {/* Tips */}
            <div className="rounded-2xl p-4 border text-sm" style={{ background: "#fffbeb", borderColor: "#fef3c7" }}>
              <p className="font-semibold text-amber-800 mb-2">💡 Съвети за по-добър анализ</p>
              <ul className="space-y-1 text-amber-700">
                <li>• Сателитни снимки: минимум 10м/пиксел резолюция</li>
                <li>• PDF: пълен документ с всички страници</li>
                <li>• Снимки при слънчево (ясно) небе дават по-точни резултати</li>
                <li>• Включете GPS координатите ако е налично</li>
              </ul>
            </div>
          </div>

          {/* Results Panel */}
          <div>
            {!result && !loading && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border h-full flex flex-col items-center justify-center text-center"
                style={{ borderColor: "#e0ddd5", minHeight: "400px" }}>
                <div className="text-6xl mb-4 opacity-30">🛰️</div>
                <p className="font-semibold text-gray-400 text-lg">Качете файл за анализ</p>
                <p className="text-gray-300 text-sm mt-2">
                  Резултатите ще се появят тук след анализа
                </p>
              </div>
            )}

            {loading && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border flex flex-col items-center justify-center"
                style={{ borderColor: "#e0ddd5", minHeight: "400px" }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 animate-pulse"
                  style={{ background: "#e8f5e9" }}>🛰️</div>
                <p className="font-semibold text-gray-700">AI анализира файла...</p>
                <div className="mt-4 space-y-2 w-full max-w-xs">
                  {["Разпознаване на тип земя...", "Оценка на почвата...", "Анализ на инфраструктура...", "Генериране на препоръки..."].map((s, i) => (
                    <div key={s} className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#52b788", animationDelay: `${i * 0.3}s` }} />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result && (
              <div className="bg-white rounded-2xl shadow-sm border overflow-hidden" style={{ borderColor: "#e0ddd5" }}>
                {/* Result header */}
                <div className="px-5 py-4 flex items-center gap-3"
                  style={{ background: "linear-gradient(135deg, #1b4332, #2d6a4f)" }}>
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                    {result.fileType === "pdf" ? "📄" : "🛰️"}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">AI Анализ завършен</p>
                    <p className="text-green-200 text-xs truncate max-w-[200px]">{result.fileName}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs px-2 py-1 rounded-full text-white"
                      style={{ background: "rgba(255,255,255,0.2)" }}>
                      {result.fileType === "pdf" ? "📄 PDF" : "🖼️ Снимка"}
                    </span>
                  </div>
                </div>

                <div className="p-5 max-h-[600px] overflow-y-auto scrollbar-thin">
                  <div className="prose prose-sm max-w-none">
                    {formatAnalysis(result.analysis)}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="px-5 py-4 border-t flex gap-3" style={{ borderColor: "#e8f5e9", background: "#f9fdfb" }}>
                  <Link href="/#assistant"
                    className="flex-1 py-2.5 rounded-xl text-center text-sm font-medium text-white transition-opacity hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, #2d6a4f, #40916c)" }}>
                    🤖 Задай въпрос на AI
                  </Link>
                  <Link href="/calculator"
                    className="flex-1 py-2.5 rounded-xl text-center text-sm font-medium border transition-colors hover:bg-green-50"
                    style={{ borderColor: "#2d6a4f", color: "#2d6a4f" }}>
                    📊 Калкулатор
                  </Link>
                  <button
                    onClick={() => { setResult(null); setFile(null); setPreview(null); setQuestion(""); }}
                    className="px-4 py-2.5 rounded-xl text-sm text-gray-500 border hover:bg-gray-50 transition-colors"
                    style={{ borderColor: "#e5e7eb" }}>
                    🔄 Нов
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* How it works */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: "#1b4332" }}>Как работи анализът?</h2>
          <div className="grid sm:grid-cols-4 gap-4">
            {[
              { step: "1", icon: "📁", title: "Качете файл", desc: "Сателитна снимка, PDF документ или скрийншот от кадастъра" },
              { step: "2", icon: "❓", title: "Добавете въпрос", desc: "По желание уточнете какво искате да знаете за имота" },
              { step: "3", icon: "🤖", title: "AI Анализира", desc: "Claude AI разпознава терена, почвата, инфраструктурата и документите" },
              { step: "4", icon: "📊", title: "Получете отчет", desc: "Подробна оценка с инвестиционни препоръки и рискове" },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-5 shadow-sm border text-center" style={{ borderColor: "#e0ddd5" }}>
                <div className="w-8 h-8 rounded-full text-sm font-bold text-white flex items-center justify-center mx-auto mb-3"
                  style={{ background: "#2d6a4f" }}>{s.step}</div>
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className="font-semibold text-sm mb-1" style={{ color: "#1b4332" }}>{s.title}</p>
                <p className="text-xs text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 rounded-2xl text-sm text-center" style={{ background: "#f0f0f0", color: "#666" }}>
          ⚠️ Анализът е с информационна цел. За официална оценка се консултирайте с лицензиран оценител и агроном.
          Точността зависи от качеството и резолюцията на предоставените материали.
        </div>
      </div>
    </div>
  );
}
