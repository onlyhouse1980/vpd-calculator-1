'use client';

import { useState, useEffect, useRef } from 'react';

// Pre‑defined VPD ranges (exactly from original)
const ranges = [
  { max: 0.39, icon: '⚠️', text: 'Danger: Too Low', bg: 'bg-red-500/10', textCol: 'text-red-400', border: 'border-red-500/20', fill: 'bg-red-500' },
  { max: 0.8, icon: '🌱', text: 'Seedlings / Early Veg', bg: 'bg-blue-500/10', textCol: 'text-blue-400', border: 'border-blue-500/20', fill: 'bg-blue-500' },
  { max: 1.2, icon: '🌿', text: 'Late Veg / Early Flower', bg: 'bg-emerald-500/10', textCol: 'text-emerald-400', border: 'border-emerald-500/20', fill: 'bg-emerald-500' },
  { max: 1.5, icon: '🌸', text: 'Mid / Late Flower', bg: 'bg-amber-500/10', textCol: 'text-amber-400', border: 'border-amber-500/20', fill: 'bg-amber-500' },
  { max: 99.0, icon: '⚠️', text: 'Danger: Too High', bg: 'bg-red-500/10', textCol: 'text-red-400', border: 'border-red-500/20', fill: 'bg-red-500' },
];

export default function HomePage() {
  // State for temperature and humidity
  const [temp, setTemp] = useState(25.0);
  const [rh, setRh] = useState(65);
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);

  // Register service worker for installable PWA
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((reg) => console.log('Service Worker registered:', reg.scope))
        .catch((err) => console.error('Service Worker registration failed:', err));
    }
  }, []);

  // VPD calculation using the exact formula from original
  const svp = 0.61078 * Math.exp((17.27 * temp) / (temp + 237.3));
  const avp = svp * (rh / 100);
  const vpd = svp - avp;

  // Determine current range
  const currentRange = ranges.find((r) => vpd <= r.max) ?? ranges[ranges.length - 1];

  // Gauge percentage (capped at 2.0)
  const gaugePercent = Math.min(Math.max((vpd / 2.0) * 100, 0), 100);

  // Modal toggle
  const toggleModal = () => setModalOpen((prev) => !prev);

  // Close when clicking outside the modal content
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      toggleModal();
    }
  };

  return (
    <>
      {/* Header */}
      <header className="bg-zinc-900/80 backdrop-blur-md border-b border-zinc-800/80 px-6 py-4 sticky top-0 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-8 h-8" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            {/* Background Gauge Track (Light Green) */}
            <path d="M 25 95 A 50 50 0 1 1 95 95" fill="none" stroke="#d1fae5" strokeWidth="14" strokeLinecap="round"/>
            {/* Active Gauge Dial (Emerald Green) */}
            <path d="M 25 95 A 50 50 0 0 1 60 10" fill="none" stroke="#10b981" strokeWidth="14" strokeLinecap="round"/>
            {/* Central Leaf */}
            <path d="M 60 80 C 40 75, 40 40, 60 30 C 80 40, 80 75, 60 80 Z" fill="#10b981"/>
            {/* Leaf Stem */}
            <path d="M 60 80 L 60 92" stroke="#10b981" strokeWidth="8" strokeLinecap="round"/>
          </svg>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">VPD Tracker</h1>
        </div>
        <button
          onClick={toggleModal}
          className="text-zinc-400 hover:text-brand-400 transition-colors p-2"
          aria-label="Information"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col p-6 max-w-md mx-auto w-full gap-8 relative">
        {/* Result Display Card */}
        <div className="bg-zinc-900/60 backdrop-blur-md rounded-3xl shadow-xl p-6 text-center border border-zinc-800/80 flex flex-col items-center relative overflow-hidden">
          {/* Dynamic Background Glow based on status */}
          <div className={`absolute inset-0 opacity-10 status-transition ${currentRange.fill}`} />

          <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2 relative z-10">
            Current VPD
          </h2>
          <div className="flex items-baseline justify-center gap-1 relative z-10">
            <span className="text-6xl font-black text-zinc-100 tabular-nums tracking-tighter">
              {vpd.toFixed(2)}
            </span>
            <span className="text-xl font-medium text-zinc-400">kPa</span>
          </div>

          {/* Status Badge */}
          <div
            className={`mt-4 px-4 py-1.5 rounded-full text-sm font-bold status-transition inline-flex items-center gap-2 relative z-10 shadow-sm border ${currentRange.bg} ${currentRange.textCol} ${currentRange.border}`}
          >
            <span>{currentRange.icon}</span>
            <span>{currentRange.text}</span>
          </div>

          {/* Gauge Bar */}
          <div className="w-full h-2 bg-zinc-800 rounded-full mt-6 relative overflow-hidden">
            <div
              className={`absolute top-0 left-0 h-full rounded-full status-transition ${currentRange.fill}`}
              style={{ width: `${gaugePercent}%` }}
            />
          </div>
          <div className="w-full flex justify-between text-[10px] text-zinc-500 mt-1 font-medium px-1">
            <span>0.0</span>
            <span>0.4</span>
            <span>0.8</span>
            <span>1.2</span>
            <span>1.5</span>
            <span>2.0+</span>
          </div>
        </div>

        {/* Controls Card */}
        <div className="bg-zinc-900/60 backdrop-blur-md rounded-3xl shadow-xl p-6 border border-zinc-800/80 flex flex-col gap-6">
          {/* Temperature Input */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <label htmlFor="temp-slider" className="text-sm font-semibold text-zinc-300 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                Temperature
              </label>
              <div className="bg-zinc-950 px-3 py-1 rounded-lg border border-zinc-800/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                <span className="font-bold text-zinc-100 tabular-nums">{temp.toFixed(1)}</span>
                <span className="text-zinc-400 text-sm">°C</span>
              </div>
            </div>
            <input
              id="temp-slider"
              type="range"
              min={15}
              max={35}
              step={0.1}
              value={temp}
              onChange={(e) => setTemp(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <hr className="border-zinc-800/60" />

          {/* Humidity Input */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <label htmlFor="rh-slider" className="text-sm font-semibold text-zinc-300 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                  />
                </svg>
                Relative Humidity
              </label>
              <div className="bg-zinc-950 px-3 py-1 rounded-lg border border-zinc-800/80 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                <span className="font-bold text-zinc-100 tabular-nums">{rh}</span>
                <span className="text-zinc-400 text-sm">%</span>
              </div>
            </div>
            <input
              id="rh-slider"
              type="range"
              min={30}
              max={90}
              step={1}
              value={rh}
              onChange={(e) => setRh(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </main>

      {/* Instructions Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm"
          onClick={handleBackdropClick}
        >
          <div
            className="bg-zinc-900 rounded-t-3xl p-6 md:rounded-3xl md:max-w-md md:mx-auto md:mb-10 w-full transform translate-y-0 transition-transform duration-300 ease-out shadow-2xl border border-zinc-800"
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-bold text-zinc-100">How to use this app</h3>
              <button
                onClick={toggleModal}
                className="bg-zinc-800 p-2 rounded-full text-zinc-400 hover:bg-zinc-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 text-sm text-zinc-300">
              <p><strong className="text-zinc-100">To save to your homescreen:</strong></p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-zinc-200">iOS (Safari):</strong> Tap the &quot;Share&quot; icon (square with an arrow pointing
                  up) at the bottom, scroll down, and tap <strong className="text-zinc-200">&quot;Add to Home Screen&quot;</strong>.
                </li>
                <li>
                  <strong className="text-zinc-200">Android (Chrome):</strong> Tap the three dots (menu) in the top right corner and
                  select <strong className="text-zinc-200">&quot;Add to Home screen&quot;</strong> or <strong className="text-zinc-200">&quot;Install app&quot;</strong>.
                </li>
              </ul>

              <hr className="my-4 border-zinc-800" />

              <p><strong className="text-zinc-100">VPD Target Ranges:</strong></p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">🌱</span>
                  <div>
                    <strong className="text-zinc-200">0.4 - 0.8 kPa (Seedlings/Clones):</strong> High humidity
                    keeps delicate plants from drying out while roots form.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">🌿</span>
                  <div>
                    <strong className="text-zinc-200">0.8 - 1.2 kPa (Vegetative):</strong> Optimal for rapid
                    growth and nutrient uptake.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">🌸</span>
                  <div>
                    <strong className="text-zinc-200">1.2 - 1.5 kPa (Flowering):</strong> Lower humidity
                    prevents rot and drives heavy nutrient uptake for flowers.
                  </div>
                </li>
              </ul>
            </div>

            <button
              onClick={toggleModal}
              className="w-full mt-6 bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md shadow-brand-500/20 active:scale-[0.98]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
