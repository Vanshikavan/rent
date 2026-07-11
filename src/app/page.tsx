'use client';

import React, { useState } from 'react';
import { DESKS, CHAIRS, ACCESSORIES, ALL_PRODUCTS, WorkspaceState, calculateRentDetails, getProductById } from '../data/products';
import WorkspacePreview from '../components/WorkspacePreview';
import CheckoutModal from '../components/CheckoutModal';
import AmbientPlayer from '../components/AmbientPlayer';
import { Sparkles, Palmtree, MapPin, ShieldCheck, Heart, Check, Plus, ShoppingCart, LayoutGrid } from 'lucide-react';

export default function Home() {
  const [state, setState] = useState<WorkspaceState>({
    desk: DESKS[0], // default to first black table
    chair: CHAIRS[0], // default to Ergonomic Chair
    accessories: ['monitor-sidestand', 'acc-hub-mav'], // default accessories
    zones: [], 
    durationWeeks: 4, // default to 1 month term (10% off)
    roomScene: 'middle',
    wallColor: '#f4f4f5',
    renderMode: 'photo'
  });

  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'table' | 'chair' | 'monitor' | 'stand' | 'accessories'>('all');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Compute pricing totals for summary card
  const pricing = calculateRentDetails(state);

  const handleItemSelect = (productId: string, category: 'table' | 'chair' | 'monitor' | 'stand' | 'accessories') => {
    setState(prev => {
      if (category === 'table') {
        const selectedDesk = DESKS.find(d => d.id === productId) || prev.desk;
        return { ...prev, desk: selectedDesk };
      }
      if (category === 'chair') {
        const selectedChair = CHAIRS.find(c => c.id === productId) || prev.chair;
        return { ...prev, chair: selectedChair };
      }
      // Monitors, stands, and general accessories are mapped into accessories state array
      const exists = prev.accessories.includes(productId);
      const newAccs = exists 
        ? prev.accessories.filter(id => id !== productId)
        : [...prev.accessories, productId];
      return { ...prev, accessories: newAccs };
    });
  };

  // Get items based on selected folder/category filter
  const getFilteredItems = () => {
    if (activeCategoryFilter === 'all') {
      return ALL_PRODUCTS;
    }
    return ALL_PRODUCTS.filter(p => p.category === activeCategoryFilter);
  };

  const isItemSelected = (productId: string, category: 'table' | 'chair' | 'monitor' | 'stand' | 'accessories') => {
    if (category === 'table') return state.desk.id === productId;
    if (category === 'chair') return state.chair.id === productId;
    return state.accessories.includes(productId);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-zinc-100 font-sans selection:bg-[#10b981] selection:text-black flex flex-col justify-between relative overflow-hidden">
      
      {/* Premium background grid & glow patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#10b981]/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Header section - Clean, static, borderless */}
      <header className="bg-[#070708]/80 backdrop-blur-md z-40 relative">
        <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#10b981] to-[#059669] flex items-center justify-center shadow-lg shadow-[#10b981]/25">
              <Palmtree className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg font-black tracking-wider text-white">
                MONIS.RENT
              </span>
              <span className="text-[9px] text-[#10b981] font-extrabold tracking-widest block uppercase -mt-1">
                Bali Office Equip
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs text-zinc-400 font-medium">
            <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-help">
              <MapPin className="w-3.5 h-3.5 text-[#10b981]" />
              <span>Canggu • Seminyak • Ubud • Uluwatu</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-white transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10b981]" />
              <span>Free Delivery & Installation</span>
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

      {/* Main Designer Area - Clean monis.rent layout */}
      <main className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-2 space-y-8 relative flex-grow">
        
        {/* Title Info */}
        <section className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Design Your Bali Office Setup
          </h1>
          <p className="text-sm text-zinc-400 leading-normal">
            Drag, resize, and custom-position objects in the villa visualizer. Select setup gear from the picker box. We install and adjust everything directly inside your villa.
          </p>
        </section>

        {/* 2-Column Dashboard (Visualizer on Left, Unified Item Picker on Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* 1. Left Panel - Visualizer & Setup Summary controls (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Visualizer Canvas */}
            <WorkspacePreview state={state} />

            {/* Customizer Sub-settings Toolbar (Duration, Color picker, Camera presets) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-zinc-900/30 border border-zinc-900 p-4 rounded-2xl backdrop-blur-sm">
              
              {/* Settings Item: Wall Paint */}
              <div className="flex flex-col gap-1.5 justify-center">
                <span className="text-[9px] font-extrabold text-zinc-500 uppercase tracking-widest">Wall Color</span>
                <div className="flex gap-2">
                  {[
                    { hex: '#f4f4f5', name: 'White' },
                    { hex: '#dbeafe', name: 'Soft Blue' },
                    { hex: '#fef3c7', name: 'Warm Beige' },
                    { hex: '#e2e8f0', name: 'Slate Grey' },
                    { hex: '#d1fae5', name: 'Mint Green' }
                  ].map(color => (
                    <button
                      key={color.hex}
                      onClick={() => setState(prev => ({ ...prev, wallColor: color.hex }))}
                      className={`w-5 h-5 rounded-full border transition-all ${
                        state.wallColor === color.hex
                          ? 'border-[#10b981] scale-110 shadow-lg'
                          : 'border-zinc-800 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Settings Item: Room Scene preset */}
              <div className="flex flex-col gap-1.5 justify-center">
                <span className="text-[9px] font-extrabold text-zinc-500 uppercase tracking-widest">View Angle</span>
                <div className="flex bg-[#070708] rounded-xl p-1 border border-zinc-800">
                  {[
                    { id: 'middle', label: 'Center' },
                    { id: 'corner', label: 'Corner' },
                    { id: 'window', label: 'Window' }
                  ].map(scene => (
                    <button
                      key={scene.id}
                      onClick={() => setState(prev => ({ ...prev, roomScene: scene.id as any }))}
                      className={`flex-1 py-1 rounded-lg text-[10px] font-extrabold transition-all ${
                        state.roomScene === scene.id
                          ? 'bg-[#10b981] text-black shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {scene.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Settings Item: Rental Duration Weeks */}
              <div className="flex flex-col gap-1.5 justify-center">
                <span className="text-[9px] font-extrabold text-zinc-500 uppercase tracking-widest">Duration</span>
                <div className="flex bg-[#070708] rounded-xl p-1 border border-zinc-800">
                  {[
                    { val: 1, label: '1 Wk' },
                    { val: 2, label: '2 Wk' },
                    { val: 4, label: '4 Wk' },
                    { val: 12, label: '12 Wk' }
                  ].map(dur => (
                    <button
                      key={dur.val}
                      onClick={() => setState(prev => ({ ...prev, durationWeeks: dur.val }))}
                      className={`flex-1 py-1 rounded-lg text-[10px] font-extrabold transition-all ${
                        state.durationWeeks === dur.val
                          ? 'bg-[#10b981] text-black shadow-sm'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Premium pricing and rent call-to-action */}
            <div className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-zinc-900/30 border border-zinc-900 rounded-3xl gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase mb-1">Weekly Rental Total</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white">${pricing.weeklyRate}</span>
                  <span className="text-zinc-500 text-xs font-semibold">/ week</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mt-1">
                  <span>Term: <strong>{state.durationWeeks} weeks</strong></span>
                  {pricing.discountPercent > 0 && (
                    <>
                      <span>•</span>
                      <span className="text-[#10b981] font-semibold">-{pricing.discountPercent}% Long-term Discount</span>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-[#10b981] hover:bg-[#059669] text-black font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-[#10b981]/15 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4 stroke-[2.5px]" />
                <span>Rent Your Setup</span>
              </button>
            </div>

          </div>

          {/* 2. Right Panel - Single Unified Select box containing all items (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-900/20 border border-zinc-900 rounded-3xl p-5 flex flex-col gap-4">
            
            {/* Box Header & Category Filter Buttons (Folder Names) */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-[#10b981]" />
                  <span className="text-xs font-black text-white uppercase tracking-wider">Select Setup Elements</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">Setup Items Picker</span>
              </div>

              {/* Pill filter row (Using folder names) */}
              <div className="flex flex-wrap bg-[#070708] rounded-xl p-1 border border-zinc-800/80 gap-0.5">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'table', label: 'table' },
                  { id: 'chair', label: 'chair' },
                  { id: 'monitor', label: 'monitor' },
                  { id: 'stand', label: 'stand' },
                  { id: 'accessories', label: 'accessories' }
                ].map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveCategoryFilter(filter.id as any)}
                    className={`flex-1 min-w-[70px] py-2 text-[10px] font-extrabold rounded-lg transition-all duration-300 ${
                      activeCategoryFilter === filter.id
                        ? 'bg-[#10b981] text-black shadow-md'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable grid list of products */}
            <div className="flex-grow overflow-y-auto max-h-[500px] pr-1 space-y-2.5">
              {getFilteredItems().map(product => {
                const isSelected = isItemSelected(product.id, product.category);
                
                return (
                  <div
                    key={product.id}
                    onClick={() => handleItemSelect(product.id, product.category)}
                    className={`group cursor-pointer rounded-2xl p-3 border transition-all duration-300 flex items-center justify-between ${
                      isSelected
                        ? 'border-[#10b981] bg-[#10b981]/5'
                        : 'border-zinc-850 hover:border-zinc-800 bg-[#070708]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-11 h-11 rounded-xl object-cover border border-zinc-800" 
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white group-hover:text-[#10b981] transition-colors">
                          {product.name}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-semibold">
                          ${product.price}/week
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-[#10b981] text-black flex items-center justify-center shadow-md">
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-zinc-800 text-zinc-600 flex items-center justify-center group-hover:border-zinc-600 group-hover:text-zinc-400">
                          <Plus className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Ambient Player inside selector box */}
            <div className="border-t border-zinc-900 pt-4 mt-1">
              <AmbientPlayer />
            </div>

          </div>

        </section>

      </main>

      {/* Footer section */}
      <footer className="border-t border-zinc-900 bg-[#070708] py-8 text-center text-xs text-zinc-600 mt-6 relative z-10">
        <div className="w-full max-w-[1500px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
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
