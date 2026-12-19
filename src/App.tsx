import React, { useState } from 'react';
import { INITIAL_CARDS } from './data/cards';

export default function App() {
  const [tab, setTab] = useState<'hub' | 'pokedex'>('pokedex');
  const [cards] = useState(INITIAL_CARDS);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <header className="p-4 border-b border-slate-800 flex items-center justify-between">
        <h1 className="font-bold text-lg">Plane Pokédex</h1>
        <span className="text-xs text-sky-400">
          {cards.filter((c) => c.unlocked).length}/{cards.length} sbloccate
        </span>
      </header>

      {tab === 'hub' ? (
        <main className="p-4 space-y-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <p className="text-sm font-semibold">Flight Hub (MVP)</p>
            <p className="text-xs text-slate-400 mt-1">
              Qui collegheremo scansione BCBP, verifica nome, info volo/gate e consigli aeroporto.
            </p>
          </div>
        </main>
      ) : (
        <main className="p-4 grid grid-cols-2 gap-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`rounded-xl border p-2.5 ${
                card.unlocked
                  ? 'bg-slate-900 border-sky-500/40'
                  : 'bg-slate-900/50 border-slate-800 opacity-60 grayscale'
              }`}
            >
              <img
                src={card.imageUrl}
                alt={`${card.model} ${card.airline}`}
                className="w-full h-24 object-cover rounded-lg mb-2"
              />
              <div className="text-[10px] uppercase tracking-wider text-sky-300">
                {card.rarity} · {card.airline}
              </div>
              <div className="text-sm font-semibold leading-tight">{card.model}</div>
              <div className="text-[11px] text-slate-400 mt-1">
                {card.unlocked ? 'Sbloccata' : 'Bloccata'}
              </div>
            </div>
          ))}
        </main>
      )}

      <nav className="fixed bottom-0 inset-x-0 bg-slate-900/95 border-t border-slate-800 grid grid-cols-2">
        <button
          onClick={() => setTab('hub')}
          className={`py-3 text-sm ${tab === 'hub' ? 'text-sky-400 font-semibold' : 'text-slate-400'}`}
        >
          Flight Hub
        </button>
        <button
          onClick={() => setTab('pokedex')}
          className={`py-3 text-sm ${tab === 'pokedex' ? 'text-sky-400 font-semibold' : 'text-slate-400'}`}
        >
          Pokédex
        </button>
      </nav>
    </div>
  );
}
