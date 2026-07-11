'use client';

import React, { useState } from 'react';
import { DESKS, CHAIRS, WorkspaceState } from '../data/products';
import WorkspacePreview from '../components/WorkspacePreview';
import SidebarOptions from '../components/SidebarOptions';
import CheckoutModal from '../components/CheckoutModal';
import AmbientPlayer from '../components/AmbientPlayer';
import { Sparkles, Palmtree, MapPin, Compass, ShieldCheck, Heart } from 'lucide-react';

export default function Home() {
  const [state, setState] = useState<WorkspaceState>({
    desk: DESKS[0], // default to first desk (Electric Adjustable)
    chair: CHAIRS[0], // default to first chair (Ergonomic Chair)
    accessories: ['acc-multimedia-27', 'acc-keyboard', 'acc-mouse'], // default setup accessories
    zones: [], // no default add-ons
    durationWeeks: 4, // default to 1 month block (10% off)
    roomScene: 'middle',
    wallColor: '#f4f4f5',
    renderMode: 'photo'
  });

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-emerald-500 selection:text-zinc-950">
      
      {/* Decorative ambient lighting backdrops */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header section */}
      <header className="border-b border-zinc-900 bg-zinc-950/60 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Palmtree className="w-6 h-6 text-zinc-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg font-black tracking-wider bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
                MONIS.RENT
              </span>
              <span className="text-[10px] text-emerald-400 font-extrabold tracking-widest block uppercase -mt-1">
                Bali Office Equip
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
            <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-help">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Canggu • Seminyak • Ubud • Uluwatu</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-white transition-colors">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Free Delivery & Setup</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-teal-400 flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Bali Nomad Special
            </span>
          </div>
        </div>
      </header>

      {/* Main Designer Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 relative">
        
        {/* Intro Promo banner */}
        <section className="text-center max-w-3xl mx-auto space-y-3.5">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Design Your Dream Bali Setup
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Stop working from dining tables. Drag, toggle, and construct your perfect remote office setup. We deliver, install, and adjust it right inside your Bali villa.
          </p>
        </section>

        {/* Workspace Creator Area (Preview vs Controls) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: 2.5D Canvas & Ambient console (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <WorkspacePreview state={state} />
            <AmbientPlayer />
          </div>

          {/* Right panel: Controls & Price breakdowns (5 cols) */}
          <div className="lg:col-span-5 h-full">
            <SidebarOptions 
              state={state} 
              setState={setState} 
              onRentClick={() => setIsCheckoutOpen(true)} 
            />
          </div>
        </section>

        {/* Quality Guarantees / Features section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-zinc-900">
          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Flexible Subscriptions</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Rent weekly or monthly. Extend, upgrade, or swap equipment anytime as your business or team size adapts.
            </p>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Premium Ergonomics</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Hand-picked mesh chairs, solid Indonesian hardwoods, and custom brackets setup by posture experts.
            </p>
          </div>

          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-5 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Zero Setup Friction</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Skip the logistics. Our team handles clean routing, height adjustments, and monitor mounts directly at your villa.
            </p>
          </div>
        </section>

      </main>

      {/* Footer footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 text-center text-xs text-zinc-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Monis Rent. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-1 text-zinc-500">
            <span>Built with passion in Bali for nomads worldwide</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
          </div>
        </div>
      </footer>

      {/* Checkout modal sheet */}
      <CheckoutModal
        state={state}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

    </div>
  );
}
