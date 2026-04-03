"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <span className="font-bold text-xl" style={{ color: "#2d6a4f" }}>
              АгроИнвест<span style={{ color: "#c9920a" }}>БГ</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/listings" className="text-gray-600 hover:text-green-700 font-medium transition-colors">
              Имоти
            </Link>
            <Link href="/regions" className="text-gray-600 hover:text-green-700 font-medium transition-colors">
              Региони
            </Link>
            <Link href="/calculator" className="text-gray-600 hover:text-green-700 font-medium transition-colors">
              Калкулатор
            </Link>
            <Link href="/analyze" className="text-gray-600 hover:text-green-700 font-medium transition-colors flex items-center gap-1">
              🛰️ Анализ
            </Link>
            <Link
              href="/#assistant"
              className="px-4 py-2 rounded-full text-white font-medium text-sm transition-opacity hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #2d6a4f, #40916c)" }}
            >
              AI Асистент
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            <div className="w-6 h-0.5 bg-gray-700 mb-1.5" />
            <div className="w-6 h-0.5 bg-gray-700 mb-1.5" />
            <div className="w-6 h-0.5 bg-gray-700" />
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            <Link href="/listings" className="text-gray-700 font-medium py-1" onClick={() => setOpen(false)}>Имоти</Link>
            <Link href="/regions" className="text-gray-700 font-medium py-1" onClick={() => setOpen(false)}>Региони</Link>
            <Link href="/calculator" className="text-gray-700 font-medium py-1" onClick={() => setOpen(false)}>Калкулатор</Link>
            <Link href="/analyze" className="text-gray-700 font-medium py-1" onClick={() => setOpen(false)}>🛰️ Анализ</Link>
            <Link href="/#assistant" className="text-green-700 font-medium py-1" onClick={() => setOpen(false)}>AI Асистент</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
