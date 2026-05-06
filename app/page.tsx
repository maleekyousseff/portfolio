"use client";

import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ArrowRight, Mail, Search, ChevronLeft, ChevronRight, TrendingUp, Heart, Play, ShoppingBag, Coffee, Eye, Users, ThumbsUp, MessageCircle, Plus, Minus } from 'lucide-react';

// =================== FRAMES ===================

const DesktopFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full max-w-[min(100%,720px)] aspect-[16/10] rounded-xl shadow-2xl overflow-hidden flex flex-col shrink-0" style={{ background: '#FFFFFF' }}>
    <div className="flex items-center gap-1.5 px-3 py-2 border-b shrink-0" style={{ borderColor: '#F0F0F0' }}>
      <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FF5F57' }} />
      <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FEBC2E' }} />
      <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#28C840' }} />
      <div className="ml-auto h-3 w-32 rounded" style={{ background: '#F5F5F5' }} />
    </div>
    <div className="flex-1 overflow-hidden">{children}</div>
  </div>
);

const MobileFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="w-[260px] aspect-[9/19] rounded-[34px] shadow-2xl p-1.5 shrink-0" style={{ background: '#0A0A0A' }}>
    <div className="rounded-[28px] h-full overflow-hidden flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="h-7 flex items-center justify-center shrink-0" style={{ background: '#0A0A0A' }}>
        <div className="w-16 h-3 rounded-full" style={{ background: '#000' }} />
      </div>
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  </div>
);

// =================== REAL PROJECTS ===================

const VoyverseScreens = (_: { color: string; accent: string }) => {
  const slides: { key: string; src: string; alt: string; unoptimized?: boolean }[] = [
    { key: 'vv-svg', src: '/projet2/LANDING%20PAGE%20VERSION%201.svg', alt: 'Voyverse — landing (vector)', unoptimized: true },
    { key: 'vv-lp', src: '/projet2/landing%20page.png', alt: 'Voyverse — landing' },
    { key: 'vv-sv', src: '/projet2/service.png', alt: 'Voyverse — services section' },
    { key: 'vv-te', src: '/projet2/testomon.png', alt: 'Voyverse — testimonials' },
  ];
  return slides.map(({ key, src, alt, unoptimized }) => (
    <DesktopFrame key={key}>
      <div className="relative h-full w-full">
        <Image src={src} alt={alt} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 720px" quality={100} priority={key === 'vv-svg'} unoptimized={unoptimized} />
      </div>
    </DesktopFrame>
  ));
};

const WayzelloScreens = (_: { color: string; accent: string }) => {
  const slides: { key: string; src: string; alt: string }[] = [
    { key: 'wz-w2', src: '/Wayzello%20Maleek/wiz2.png', alt: 'Wayzello — marketing landing' },
    { key: 'wz-w1', src: '/Wayzello%20Maleek/wiz1.png', alt: 'Wayzello — workspace overview' },
    { key: 'wz-bd', src: '/Wayzello%20Maleek/board.png', alt: 'Wayzello — board view' },
    { key: 'wz-ed', src: '/Wayzello%20Maleek/edit.png', alt: 'Wayzello — task detail' },
  ];
  return slides.map(({ key, src, alt }, i) => (
    <DesktopFrame key={key}>
      <div className="relative h-full w-full">
        <Image src={src} alt={alt} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 720px" quality={100} priority={i === 0} />
      </div>
    </DesktopFrame>
  ));
};

const VentHubScreens = (_: { color: string; accent: string }) => {
  const slides: { key: string; src: string; alt: string }[] = [
    { key: 'vh-sp', src: '/Events/Splash%20Screen.png', alt: 'VentHub — splash' },
    { key: 'vh-o1', src: '/Events/Onboarding%201.png', alt: 'VentHub — onboarding' },
    { key: 'vh-hm', src: '/Events/Home.png', alt: 'VentHub — home' },
    { key: 'vh-ed', src: '/Events/Event%20Details.png', alt: 'VentHub — event details' },
    { key: 'vh-pr', src: '/Events/My%20Profile.png', alt: 'VentHub — profile' },
  ];
  return slides.map(({ key, src, alt }, i) => (
    <MobileFrame key={key}>
      <div className="relative h-full w-full bg-white">
        <Image src={src} alt={alt} fill className="object-cover object-top" sizes="260px" quality={100} priority={i === 0} />
      </div>
    </MobileFrame>
  ));
};

// =================== BLOOM — WELLNESS / MEDITATION APP ===================

const BloomScreens = ({ color, accent }: { color: string; accent: string }) => [
  // 1. Home with daily check-in
  <MobileFrame key="bl1">
    <div className="h-full flex flex-col p-3 gap-3" style={{ background: `linear-gradient(180deg, ${accent}30 0%, #FFFFFF 60%)` }}>
      <div className="flex justify-between items-center">
        <div>
          <div className="text-[9px]" style={{ color: '#737373' }}>FRIDAY · MAY 16</div>
          <div className="font-display text-base font-bold" style={{ color: '#0A0A0A' }}>Hi, Sarah ✨</div>
        </div>
        <div className="text-[10px] flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: color, color: '#FFFFFF' }}>
          🔥 12 day streak
        </div>
      </div>
      <div className="rounded-2xl p-4" style={{ background: color, color: '#FFFFFF' }}>
        <div className="text-[9px] opacity-80 uppercase tracking-widest">TODAY&apos;S SESSION</div>
        <div className="font-display text-lg font-bold mt-1 leading-tight">Morning calm</div>
        <div className="text-[10px] opacity-80 mt-0.5">8 min · Breathwork</div>
        <div className="h-9 rounded-full flex items-center justify-center text-xs font-bold mt-3 gap-1" style={{ background: '#FFFFFF', color }}>
          <Play size={11} fill={color} /> Begin
        </div>
      </div>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>HOW DO YOU FEEL?</div>
      <div className="grid grid-cols-5 gap-1.5">
        {[{ e: '😄', l: 'Great' }, { e: '🙂', l: 'Good' }, { e: '😐', l: 'Okay' }, { e: '😔', l: 'Low' }, { e: '😣', l: 'Bad' }].map((m, i) => (
          <div key={m.l} className="aspect-square rounded-xl flex flex-col items-center justify-center" style={{ background: i === 1 ? color : '#FAFAFA', color: i === 1 ? '#FFFFFF' : '#0A0A0A' }}>
            <div className="text-base">{m.e}</div>
            <div className="text-[8px] mt-0.5" style={{ opacity: 0.85 }}>{m.l}</div>
          </div>
        ))}
      </div>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>QUICK PICKS</div>
      <div className="space-y-1.5">
        {[{ t: 'Body scan', d: '12 min · Sleep', e: '🌙' }, { t: 'Anxiety relief', d: '6 min · Calm', e: '🌿' }, { t: 'Focus boost', d: '10 min · Work', e: '🎯' }].map(p => (
          <div key={p.t} className="flex items-center gap-2 p-2 rounded-xl" style={{ background: '#FAFAFA' }}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base" style={{ background: `${color}20` }}>{p.e}</div>
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{p.t}</div>
              <div className="text-[9px]" style={{ color: '#737373' }}>{p.d}</div>
            </div>
            <Play size={12} style={{ color }} />
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,

  // 2. Active meditation session
  <MobileFrame key="bl2">
    <div className="h-full flex flex-col p-4 items-center text-center" style={{ background: `linear-gradient(180deg, ${color}, ${accent})` }}>
      <div className="flex justify-between items-center w-full">
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
          <ChevronLeft size={14} style={{ color: '#FFFFFF' }} />
        </div>
        <div className="text-[9px] uppercase tracking-widest" style={{ color: '#FFFFFFA0' }}>MORNING CALM · 8 MIN</div>
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF' }}>
          ⋯
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full" style={{ background: 'rgba(255,255,255,0.1)', animation: 'pulse-dot 4s ease-in-out infinite' }} />
          <div className="absolute inset-2 rounded-full" style={{ background: 'rgba(255,255,255,0.15)' }} />
          <div className="absolute inset-5 rounded-full" style={{ background: 'rgba(255,255,255,0.25)' }} />
          <div className="font-display text-2xl font-light italic" style={{ color: '#FFFFFF' }}>Breathe in</div>
        </div>
        <div className="font-mono text-3xl font-light mt-6" style={{ color: '#FFFFFF' }}>03:42</div>
        <div className="text-[10px] mt-1" style={{ color: '#FFFFFFB0' }}>4 min remaining</div>
      </div>
      <div className="w-full h-1 rounded-full mb-4" style={{ background: 'rgba(255,255,255,0.2)' }}>
        <div className="h-full rounded-full" style={{ width: '46%', background: '#FFFFFF' }} />
      </div>
      <div className="grid grid-cols-3 gap-3 w-full">
        <div className="h-10 rounded-full flex items-center justify-center text-[10px]" style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF' }}>15s ←</div>
        <div className="h-10 rounded-full flex items-center justify-center" style={{ background: '#FFFFFF', color }}>⏸</div>
        <div className="h-10 rounded-full flex items-center justify-center text-[10px]" style={{ background: 'rgba(255,255,255,0.15)', color: '#FFFFFF' }}>15s →</div>
      </div>
    </div>
  </MobileFrame>,

  // 3. Library / browse
  <MobileFrame key="bl3">
    <div className="h-full flex flex-col p-3 gap-2" style={{ background: '#FFFFFF' }}>
      <div className="flex justify-between items-center">
        <div className="font-display text-base font-bold" style={{ color: '#0A0A0A' }}>Library</div>
        <Search size={14} style={{ color: '#737373' }} />
      </div>
      <div className="flex gap-1 text-[9px] overflow-hidden">
        {['All', 'Sleep', 'Focus', 'Calm', 'Energy'].map((t, i) => (
          <span key={t} className="px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: i === 0 ? color : '#F5F5F5', color: i === 0 ? '#FFFFFF' : '#0A0A0A' }}>{t}</span>
        ))}
      </div>
      <div className="rounded-xl p-3 flex flex-col justify-end aspect-[16/9]" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }}>
        <div className="text-[9px] uppercase tracking-widest" style={{ color: '#FFFFFFB0' }}>FEATURED · 7 DAY SERIES</div>
        <div className="font-display text-base font-bold leading-tight" style={{ color: '#FFFFFF' }}>Letting go<br />of anxiety</div>
        <div className="flex justify-between items-end mt-1.5">
          <div className="text-[9px]" style={{ color: '#FFFFFFB0' }}>By Maya Reed · 7 sessions</div>
          <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#FFFFFF' }}>
            <Play size={11} fill={color} style={{ color }} />
          </div>
        </div>
      </div>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>POPULAR THIS WEEK</div>
      <div className="space-y-1.5 overflow-hidden">
        {[
          { t: 'Deep sleep stories', d: '24 min · Sleep', n: '12.4k' },
          { t: 'Box breathing', d: '5 min · Calm', n: '8.9k' },
          { t: 'Morning gratitude', d: '8 min · Energy', n: '6.2k' },
          { t: 'Letting go visualization', d: '15 min · Calm', n: '4.1k' },
        ].map(s => (
          <div key={s.t} className="flex items-center gap-2 py-1.5">
            <div className="w-9 h-9 rounded-lg" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{s.t}</div>
              <div className="text-[8px]" style={{ color: '#737373' }}>{s.d} · ▶ {s.n} plays</div>
            </div>
            <Heart size={11} style={{ color: '#737373' }} />
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,

  // 4. Mood tracking / progress
  <MobileFrame key="bl4">
    <div className="h-full flex flex-col p-3 gap-2" style={{ background: '#FFFFFF' }}>
      <div className="flex justify-between items-center">
        <div className="font-display text-base font-bold" style={{ color: '#0A0A0A' }}>Your progress</div>
        <div className="text-[9px]" style={{ color: '#737373' }}>This month ▾</div>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-xl p-2.5" style={{ background: `${color}15` }}>
          <div className="text-[8px] uppercase tracking-wider" style={{ color: '#737373' }}>SESSIONS</div>
          <div className="font-display text-xl font-bold mt-0.5" style={{ color }}>23</div>
          <div className="text-[8px]" style={{ color: '#737373' }}>+5 vs last month</div>
        </div>
        <div className="rounded-xl p-2.5" style={{ background: `${accent}30` }}>
          <div className="text-[8px] uppercase tracking-wider" style={{ color: '#737373' }}>MINUTES</div>
          <div className="font-display text-xl font-bold mt-0.5" style={{ color: '#0A0A0A' }}>184</div>
          <div className="text-[8px]" style={{ color: '#737373' }}>3h 4m total</div>
        </div>
      </div>
      <div className="rounded-xl p-2.5" style={{ background: '#FAFAFA' }}>
        <div className="flex justify-between items-center mb-2">
          <div className="text-[9px] uppercase tracking-wider" style={{ color: '#737373' }}>MOOD TRENDS</div>
          <div className="text-[9px]" style={{ color }}>Mostly positive ↗</div>
        </div>
        <div className="aspect-[16/7] relative">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 35" preserveAspectRatio="none">
            <path d="M0,28 L14,24 L28,26 L42,18 L56,20 L70,12 L84,14 L100,8" stroke={color} strokeWidth="1.5" fill="none" />
            <path d="M0,28 L14,24 L28,26 L42,18 L56,20 L70,12 L84,14 L100,8 L100,35 L0,35 Z" fill={color} fillOpacity="0.15" />
            {[{ x: 0, y: 28, e: '😐' }, { x: 14, y: 24, e: '😐' }, { x: 28, y: 26, e: '😔' }, { x: 42, y: 18, e: '🙂' }, { x: 56, y: 20, e: '🙂' }, { x: 70, y: 12, e: '😄' }, { x: 84, y: 14, e: '🙂' }, { x: 100, y: 8, e: '😄' }].map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="1.5" fill={color} />
            ))}
          </svg>
        </div>
        <div className="flex justify-between text-[8px] mt-1" style={{ color: '#737373' }}>
          {['W1', 'W2', 'W3', 'W4'].map(w => <span key={w}>{w}</span>)}
        </div>
      </div>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>ACHIEVEMENTS</div>
      <div className="grid grid-cols-4 gap-1.5">
        {[{ e: '🌱', l: 'First seed', u: true }, { e: '🌿', l: '7 days', u: true }, { e: '🌳', l: '30 days', u: false }, { e: '⭐', l: 'Early bird', u: true }, { e: '🌙', l: 'Night owl', u: false }, { e: '💎', l: '100 sessions', u: false }, { e: '🎯', l: 'Focused', u: true }, { e: '🏆', l: 'Master', u: false }].map((a, i) => (
          <div key={i} className="aspect-square rounded-lg flex flex-col items-center justify-center" style={{ background: a.u ? `${color}15` : '#FAFAFA', opacity: a.u ? 1 : 0.4 }}>
            <div className="text-base">{a.e}</div>
            <div className="text-[7px] mt-0.5" style={{ color: '#737373' }}>{a.l}</div>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,

  // 5. Profile / settings
  <MobileFrame key="bl5">
    <div className="h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="p-4 flex flex-col items-center text-center" style={{ background: `linear-gradient(180deg, ${color}, ${accent})` }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center font-display text-xl font-bold" style={{ background: '#FFFFFF', color }}>S</div>
        <div className="font-display text-base font-bold mt-2" style={{ color: '#FFFFFF' }}>Sarah Chen</div>
        <div className="text-[10px]" style={{ color: '#FFFFFFB0' }}>Member since March 2024</div>
        <div className="grid grid-cols-3 gap-3 mt-3 w-full">
          {[{ v: '23', l: 'Sessions' }, { v: '12', l: 'Streak' }, { v: '184m', l: 'Total' }].map(s => (
            <div key={s.l}>
              <div className="font-display text-base font-bold" style={{ color: '#FFFFFF' }}>{s.v}</div>
              <div className="text-[8px]" style={{ color: '#FFFFFFB0' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-3 space-y-1.5 flex-1">
        <div className="text-[9px] uppercase tracking-widest mb-1" style={{ color: '#737373' }}>SUBSCRIPTION</div>
        <div className="rounded-xl p-2.5 flex items-center gap-2" style={{ background: `${color}10`, border: `1px solid ${color}` }}>
          <div className="text-base">✨</div>
          <div className="flex-1">
            <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>Bloom Plus</div>
            <div className="text-[9px]" style={{ color: '#737373' }}>Renews June 12 · $7.99/mo</div>
          </div>
          <div className="text-[9px]" style={{ color }}>Manage</div>
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-2 mb-1" style={{ color: '#737373' }}>SETTINGS</div>
        {[
          { e: '🔔', l: 'Notifications', v: 'Daily at 8:00 AM' },
          { e: '🎙', l: 'Preferred voice', v: 'Maya · Calm' },
          { e: '🌙', l: 'Sleep reminder', v: '10:30 PM' },
          { e: '⌚', l: 'Apple Health', v: 'Connected' },
        ].map(s => (
          <div key={s.l} className="flex items-center gap-2 p-2 rounded-xl" style={{ background: '#FAFAFA' }}>
            <div className="text-sm">{s.e}</div>
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{s.l}</div>
              <div className="text-[8px]" style={{ color: '#737373' }}>{s.v}</div>
            </div>
            <ArrowUpRight size={10} style={{ color: '#737373' }} />
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
];

// =================== BREWLY — COFFEE E-COMMERCE ===================

const BrewlyScreens = ({ color, accent }: { color: string; accent: string }) => [
  // 1. Landing
  <DesktopFrame key="br1">
    <div className="h-full flex flex-col" style={{ background: '#FAF8F4' }}>
      <div className="px-6 py-3 flex justify-between items-center border-b" style={{ borderColor: '#E5E0D6' }}>
        <div className="flex items-center gap-2">
          <Coffee size={16} style={{ color }} />
          <div className="font-display text-base font-bold tracking-tight" style={{ color: '#0A0A0A' }}>Brewly</div>
        </div>
        <div className="flex gap-5 text-xs" style={{ color: '#525252' }}>
          <span>Beans</span><span>Subscriptions</span><span>Brewing guides</span><span>Roasters</span>
        </div>
        <div className="flex gap-3 items-center">
          <Search size={14} style={{ color: '#525252' }} />
          <div className="relative">
            <ShoppingBag size={14} style={{ color }} />
            <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full text-[8px] flex items-center justify-center text-white font-bold" style={{ background: color }}>2</div>
          </div>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-2">
        <div className="p-8 flex flex-col justify-center">
          <div className="text-[10px] uppercase tracking-widest" style={{ color }}>◆ FRESH ROASTED · WEEKLY</div>
          <div className="font-display text-4xl font-medium leading-[0.95] mt-2" style={{ color: '#0A0A0A' }}>Coffee, the way<br /><span className="italic font-light" style={{ color }}>your roaster intended.</span></div>
          <div className="text-xs mt-3 max-w-md" style={{ color: '#525252' }}>Single-origin beans from 24 small-batch roasters across Europe. Delivered within 7 days of roasting.</div>
          <div className="flex gap-2 mt-5">
            <div className="h-10 px-5 rounded-md flex items-center text-xs text-white font-medium" style={{ background: color }}>Build your subscription →</div>
            <div className="h-10 px-5 rounded-md flex items-center text-xs border" style={{ borderColor: '#0A0A0A', color: '#0A0A0A' }}>Shop one-time</div>
          </div>
          <div className="flex gap-4 mt-6">
            {[{ v: '24', l: 'Roasters' }, { v: '7d', l: 'Avg. roast age' }, { v: '4.9★', l: 'Trustpilot' }].map(s => (
              <div key={s.l} className="border-l pl-3" style={{ borderColor: '#0A0A0A' }}>
                <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>{s.v}</div>
                <div className="text-[10px]" style={{ color: '#525252' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-44 h-56 rounded-md p-3 shadow-2xl flex flex-col" style={{ background: '#FFFFFF' }}>
              <div className="aspect-square rounded mb-2" style={{ background: `linear-gradient(135deg, ${accent}, ${color})` }} />
              <div className="text-[8px] uppercase tracking-widest" style={{ color }}>SINGLE ORIGIN · ETHIOPIA</div>
              <div className="font-display text-base font-bold mt-1" style={{ color: '#0A0A0A' }}>Yirgacheffe</div>
              <div className="text-[9px] mt-1" style={{ color: '#525252' }}>Floral · Citrus · Tea-like</div>
              <div className="flex justify-between items-baseline mt-2">
                <div className="font-display text-sm font-bold" style={{ color: '#0A0A0A' }}>€16.50</div>
                <div className="text-[8px]" style={{ color: '#525252' }}>250g</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </DesktopFrame>,

  // 2. Product grid with filters
  <DesktopFrame key="br2">
    <div className="h-full flex" style={{ background: '#FFFFFF' }}>
      <div className="w-44 p-4 border-r" style={{ borderColor: '#E5E0D6', background: '#FAF8F4' }}>
        <div className="text-[9px] uppercase tracking-widest mb-2" style={{ color: '#737373' }}>FILTER · 24 BEANS</div>
        <div className="text-[10px] uppercase tracking-wider mb-1.5 mt-3 font-bold" style={{ color: '#0A0A0A' }}>Roast level</div>
        {[{ l: 'Light', n: 8, c: true }, { l: 'Medium', n: 12, c: true }, { l: 'Medium-dark', n: 3, c: false }, { l: 'Dark', n: 1, c: false }].map(f => (
          <div key={f.l} className="flex items-center gap-1.5 text-[10px] py-1">
            <div className="w-3 h-3 rounded-sm flex items-center justify-center" style={{ background: f.c ? color : '#FFFFFF', border: `1px solid ${f.c ? color : '#D4D4D4'}` }}>
              {f.c && <span className="text-white text-[8px]">✓</span>}
            </div>
            <span style={{ color: '#0A0A0A' }}>{f.l}</span>
            <span className="ml-auto" style={{ color: '#737373' }}>{f.n}</span>
          </div>
        ))}
        <div className="text-[10px] uppercase tracking-wider mb-1.5 mt-3 font-bold" style={{ color: '#0A0A0A' }}>Origin</div>
        {[{ l: 'Ethiopia', n: 6 }, { l: 'Colombia', n: 5 }, { l: 'Brazil', n: 4 }, { l: 'Kenya', n: 3 }, { l: 'Guatemala', n: 3 }].map(f => (
          <div key={f.l} className="flex items-center gap-1.5 text-[10px] py-1">
            <div className="w-3 h-3 rounded-sm" style={{ border: '1px solid #D4D4D4' }} />
            <span style={{ color: '#0A0A0A' }}>{f.l}</span>
            <span className="ml-auto" style={{ color: '#737373' }}>{f.n}</span>
          </div>
        ))}
        <div className="text-[10px] uppercase tracking-wider mb-1.5 mt-3 font-bold" style={{ color: '#0A0A0A' }}>Price</div>
        <div className="h-1 rounded-full relative mt-1.5 mb-3" style={{ background: '#E5E0D6' }}>
          <div className="absolute h-1 rounded-full" style={{ left: '20%', width: '50%', background: color }} />
          <div className="absolute w-2.5 h-2.5 rounded-full -translate-y-1/4" style={{ left: '20%', background: color }} />
          <div className="absolute w-2.5 h-2.5 rounded-full -translate-y-1/4" style={{ left: '70%', background: color }} />
        </div>
        <div className="text-[10px] flex justify-between" style={{ color: '#737373' }}><span>€8</span><span>€32</span></div>
      </div>
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <div className="text-xs" style={{ color: '#737373' }}>20 beans · 2 filters applied</div>
          <div className="flex gap-2 text-[10px]">
            <span style={{ color: '#737373' }}>Sort:</span>
            <span style={{ color: '#0A0A0A' }}>Newest first ▾</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 flex-1">
          {[
            { o: 'ETHIOPIA', n: 'Yirgacheffe', notes: 'Floral · Citrus', p: '16.50', t: 'Light' },
            { o: 'COLOMBIA', n: 'Huila Pink', notes: 'Caramel · Stone fruit', p: '14.80', t: 'Medium' },
            { o: 'KENYA', n: 'Nyeri AA', notes: 'Blackcurrant · Bright', p: '18.20', t: 'Light' },
            { o: 'BRAZIL', n: 'Cerrado', notes: 'Chocolate · Nuts', p: '12.40', t: 'Medium' },
            { o: 'GUATEMALA', n: 'Antigua', notes: 'Cocoa · Spice', p: '15.60', t: 'Medium' },
            { o: 'RWANDA', n: 'Kivu', notes: 'Berry · Tea-like', p: '17.20', t: 'Light' },
          ].map(p => (
            <div key={p.n} className="flex flex-col">
              <div className="aspect-square rounded-md mb-2 relative" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }}>
                <div className="absolute top-2 left-2 text-[7px] px-1.5 py-0.5 rounded" style={{ background: '#FFFFFF', color: '#0A0A0A' }}>{p.t}</div>
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.9)' }}>
                  <Heart size={10} style={{ color: '#525252' }} />
                </div>
              </div>
              <div className="text-[8px] uppercase tracking-widest" style={{ color: '#737373' }}>{p.o}</div>
              <div className="font-display text-xs font-bold mt-0.5" style={{ color: '#0A0A0A' }}>{p.n}</div>
              <div className="text-[8px]" style={{ color: '#737373' }}>{p.notes}</div>
              <div className="font-display text-sm font-bold mt-1" style={{ color }}>€{p.p}<span className="text-[9px] font-normal" style={{ color: '#737373' }}> / 250g</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </DesktopFrame>,

  // 3. Product detail
  <DesktopFrame key="br3">
    <div className="h-full flex" style={{ background: '#FFFFFF' }}>
      <div className="w-1/2 flex flex-col p-4" style={{ background: '#FAF8F4' }}>
        <div className="aspect-square rounded-lg flex-1" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
        <div className="grid grid-cols-4 gap-2 mt-2">
          {[1,2,3,4].map(i => (
            <div key={i} className="aspect-square rounded" style={{ background: `linear-gradient(${i*30}deg, ${color}, ${accent})`, opacity: i === 1 ? 1 : 0.5 }} />
          ))}
        </div>
      </div>
      <div className="w-1/2 p-5 flex flex-col">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>SINGLE ORIGIN · ETHIOPIA</div>
        <div className="font-display text-2xl font-bold mt-1" style={{ color: '#0A0A0A' }}>Yirgacheffe</div>
        <div className="flex items-center gap-2 mt-1">
          <div className="text-[10px]" style={{ color: '#FBBF24' }}>★★★★★</div>
          <div className="text-[10px]" style={{ color: '#737373' }}>(124 reviews)</div>
        </div>
        <div className="font-display text-2xl font-bold mt-3" style={{ color }}>€16.50<span className="text-xs font-normal" style={{ color: '#737373' }}> / 250g</span></div>
        <div className="grid grid-cols-3 gap-1.5 mt-4">
          {[{ l: 'Roast', v: 'Light' }, { l: 'Process', v: 'Washed' }, { l: 'Altitude', v: '1,950m' }, { l: 'Roasted', v: '3 days ago' }, { l: 'Best by', v: '8 weeks' }, { l: 'Variety', v: 'Heirloom' }].map(s => (
            <div key={s.l} className="rounded-md p-2" style={{ background: '#FAF8F4' }}>
              <div className="text-[8px]" style={{ color: '#737373' }}>{s.l}</div>
              <div className="text-[10px] font-bold mt-0.5" style={{ color: '#0A0A0A' }}>{s.v}</div>
            </div>
          ))}
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-3 mb-1.5" style={{ color: '#737373' }}>GRIND</div>
        <div className="grid grid-cols-4 gap-1 text-[9px]">
          {['Whole bean', 'Espresso', 'Filter', 'French press'].map((g, i) => (
            <div key={g} className="h-7 rounded flex items-center justify-center" style={{ background: i === 0 ? color : '#FAF8F4', color: i === 0 ? '#FFFFFF' : '#0A0A0A' }}>{g}</div>
          ))}
        </div>
        <div className="text-[9px] uppercase tracking-widest mt-3 mb-1.5" style={{ color: '#737373' }}>QUANTITY</div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded border" style={{ borderColor: '#D4D4D4' }}>
            <div className="w-7 h-8 flex items-center justify-center"><Minus size={11} /></div>
            <div className="w-8 text-center text-[10px] font-bold">2</div>
            <div className="w-7 h-8 flex items-center justify-center"><Plus size={11} /></div>
          </div>
          <div className="text-[9px]" style={{ color: '#737373' }}>500g total</div>
        </div>
        <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
          <div className="h-10 rounded-md flex items-center justify-center text-xs" style={{ background: '#FAF8F4', color: '#0A0A0A' }}>Add to bag</div>
          <div className="h-10 rounded-md flex items-center justify-center text-xs text-white font-bold" style={{ background: color }}>Subscribe €14.85</div>
        </div>
      </div>
    </div>
  </DesktopFrame>,

  // 4. Subscription builder
  <DesktopFrame key="br4">
    <div className="h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="px-5 py-3 border-b" style={{ borderColor: '#E5E0D6' }}>
        <div className="text-[10px] uppercase tracking-widest" style={{ color: '#737373' }}>BUILD YOUR SUBSCRIPTION · STEP 2 OF 4</div>
        <div className="font-display text-xl font-bold mt-0.5" style={{ color: '#0A0A0A' }}>How often, how much?</div>
        <div className="h-1 rounded-full mt-2" style={{ background: '#E5E0D6' }}>
          <div className="h-full w-1/2 rounded-full" style={{ background: color }} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 p-5 flex-1">
        <div>
          <div className="text-[10px] uppercase tracking-wider mb-2 font-bold" style={{ color: '#0A0A0A' }}>FREQUENCY</div>
          {[{ l: 'Every week', d: '4 bags / month', s: false }, { l: 'Every 2 weeks', d: '2 bags / month', s: true }, { l: 'Every month', d: '1 bag / month', s: false }, { l: 'Every 6 weeks', d: 'Casual sipper', s: false }].map(f => (
            <div key={f.l} className="rounded-md p-2.5 mb-1.5 flex items-center gap-2" style={{ background: f.s ? `${color}10` : '#FAF8F4', border: f.s ? `1px solid ${color}` : '1px solid transparent' }}>
              <div className="w-3 h-3 rounded-full flex items-center justify-center" style={{ border: `1.5px solid ${f.s ? color : '#D4D4D4'}` }}>
                {f.s && <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />}
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{f.l}</div>
                <div className="text-[9px]" style={{ color: '#737373' }}>{f.d}</div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider mb-2 font-bold" style={{ color: '#0A0A0A' }}>BAG SIZE</div>
          {[{ l: '250g', d: '~12 cups', p: '14.85', s: true }, { l: '500g', d: '~24 cups', p: '27.20', s: false }, { l: '1kg', d: '~48 cups', p: '49.90', s: false }].map(b => (
            <div key={b.l} className="rounded-md p-2.5 mb-1.5 flex items-center gap-2" style={{ background: b.s ? `${color}10` : '#FAF8F4', border: b.s ? `1px solid ${color}` : '1px solid transparent' }}>
              <div className="w-3 h-3 rounded-full flex items-center justify-center" style={{ border: `1.5px solid ${b.s ? color : '#D4D4D4'}` }}>
                {b.s && <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />}
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{b.l}</div>
                <div className="text-[9px]" style={{ color: '#737373' }}>{b.d}</div>
              </div>
              <div className="font-display text-xs font-bold" style={{ color: '#0A0A0A' }}>€{b.p}</div>
            </div>
          ))}
          <div className="text-[10px] uppercase tracking-wider mb-2 mt-3 font-bold" style={{ color: '#0A0A0A' }}>GRIND</div>
          <div className="grid grid-cols-2 gap-1 text-[9px]">
            {['Whole bean', 'Espresso', 'Filter', 'French press'].map((g, i) => (
              <div key={g} className="h-7 rounded flex items-center justify-center" style={{ background: i === 0 ? color : '#FAF8F4', color: i === 0 ? '#FFFFFF' : '#0A0A0A' }}>{g}</div>
            ))}
          </div>
        </div>
        <div className="rounded-md p-3 flex flex-col" style={{ background: '#FAF8F4' }}>
          <div className="text-[10px] uppercase tracking-wider mb-2 font-bold" style={{ color: '#0A0A0A' }}>YOUR BOX</div>
          <div className="rounded p-2 mb-2" style={{ background: '#FFFFFF' }}>
            <div className="aspect-video rounded mb-2" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
            <div className="text-[9px] uppercase tracking-widest" style={{ color }}>ETHIOPIA</div>
            <div className="text-xs font-bold" style={{ color: '#0A0A0A' }}>Yirgacheffe · 250g</div>
          </div>
          <div className="space-y-1 text-[10px]">
            <div className="flex justify-between"><span style={{ color: '#737373' }}>Plan</span><span style={{ color: '#0A0A0A' }}>Bi-weekly</span></div>
            <div className="flex justify-between"><span style={{ color: '#737373' }}>Bag size</span><span style={{ color: '#0A0A0A' }}>250g</span></div>
            <div className="flex justify-between"><span style={{ color: '#737373' }}>Sub. discount</span><span style={{ color }}>−10%</span></div>
            <div className="flex justify-between pt-1.5 mt-1 border-t font-bold" style={{ borderColor: '#E5E0D6', color: '#0A0A0A' }}><span>Total / month</span><span>€29.70</span></div>
          </div>
          <div className="h-9 rounded-md flex items-center justify-center text-xs text-white font-bold mt-auto" style={{ background: color }}>Continue →</div>
          <div className="text-[8px] text-center mt-1.5" style={{ color: '#737373' }}>Pause or cancel anytime</div>
        </div>
      </div>
    </div>
  </DesktopFrame>,

  // 5. Cart / checkout
  <DesktopFrame key="br5">
    <div className="h-full flex" style={{ background: '#FFFFFF' }}>
      <div className="flex-1 p-5 flex flex-col">
        <div className="font-display text-xl font-bold mb-3" style={{ color: '#0A0A0A' }}>Checkout</div>
        <div className="text-[9px] uppercase tracking-wider mb-1.5 font-bold" style={{ color: '#0A0A0A' }}>SHIPPING</div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md p-2 col-span-2" style={{ background: '#FAF8F4' }}>
            <div className="text-[8px] uppercase tracking-wider" style={{ color: '#737373' }}>FULL NAME</div>
            <div className="text-xs font-bold" style={{ color: '#0A0A0A' }}>Sarah Chen</div>
          </div>
          <div className="rounded-md p-2 col-span-2" style={{ background: '#FAF8F4' }}>
            <div className="text-[8px] uppercase tracking-wider" style={{ color: '#737373' }}>ADDRESS</div>
            <div className="text-xs font-bold" style={{ color: '#0A0A0A' }}>14 Rue de Belleville, Paris 75019</div>
          </div>
          <div className="rounded-md p-2" style={{ background: '#FAF8F4' }}>
            <div className="text-[8px] uppercase tracking-wider" style={{ color: '#737373' }}>COUNTRY</div>
            <div className="text-xs font-bold" style={{ color: '#0A0A0A' }}>France</div>
          </div>
          <div className="rounded-md p-2" style={{ background: '#FAF8F4' }}>
            <div className="text-[8px] uppercase tracking-wider" style={{ color: '#737373' }}>PHONE</div>
            <div className="text-xs font-bold" style={{ color: '#0A0A0A' }}>+33 6 12 34 56 78</div>
          </div>
        </div>
        <div className="text-[9px] uppercase tracking-wider mb-1.5 mt-3 font-bold" style={{ color: '#0A0A0A' }}>DELIVERY METHOD</div>
        <div className="space-y-1.5">
          {[{ l: 'Standard · 3-5 days', p: 'Free', s: true }, { l: 'Express · 1-2 days', p: '€5.90', s: false }].map((d, i) => (
            <div key={i} className="rounded-md p-2.5 flex items-center gap-2" style={{ background: d.s ? `${color}10` : '#FAF8F4', border: d.s ? `1px solid ${color}` : '1px solid transparent' }}>
              <div className="w-3 h-3 rounded-full flex items-center justify-center" style={{ border: `1.5px solid ${d.s ? color : '#D4D4D4'}` }}>
                {d.s && <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />}
              </div>
              <div className="flex-1 text-[10px]" style={{ color: '#0A0A0A' }}>{d.l}</div>
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{d.p}</div>
            </div>
          ))}
        </div>
        <div className="text-[9px] uppercase tracking-wider mb-1.5 mt-3 font-bold" style={{ color: '#0A0A0A' }}>PAYMENT</div>
        <div className="rounded-md p-2.5 flex items-center gap-2" style={{ background: '#FAF8F4' }}>
          <div className="w-8 h-5 rounded-sm" style={{ background: '#1A1F71' }} />
          <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>•••• 4242</div>
          <div className="ml-auto text-[9px]" style={{ color }}>Change</div>
        </div>
      </div>
      <div className="w-72 p-5 flex flex-col" style={{ background: '#FAF8F4', borderLeft: '1px solid #E5E0D6' }}>
        <div className="text-[9px] uppercase tracking-wider mb-2 font-bold" style={{ color: '#0A0A0A' }}>YOUR ORDER · 2 ITEMS</div>
        <div className="space-y-2 mb-3 flex-1">
          {[{ n: 'Yirgacheffe · 250g', q: '×2', p: '33.00', d: 'Whole bean · Subscription' }, { n: 'Huila Pink · 500g', q: '×1', p: '27.20', d: 'Espresso · One-time' }].map((p) => (
            <div key={p.n} className="flex gap-2 pb-2 border-b" style={{ borderColor: '#E5E0D6' }}>
              <div className="w-10 h-10 rounded shrink-0" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
              <div className="flex-1">
                <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{p.n}</div>
                <div className="text-[8px]" style={{ color: '#737373' }}>{p.d}</div>
                <div className="flex justify-between items-baseline mt-0.5">
                  <span className="text-[9px]" style={{ color: '#737373' }}>{p.q}</span>
                  <span className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>€{p.p}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-1 text-[10px]">
          <div className="flex justify-between"><span style={{ color: '#737373' }}>Subtotal</span><span style={{ color: '#0A0A0A' }}>€60.20</span></div>
          <div className="flex justify-between"><span style={{ color: '#737373' }}>Sub. discount (−10%)</span><span style={{ color }}>−€3.30</span></div>
          <div className="flex justify-between"><span style={{ color: '#737373' }}>Shipping</span><span style={{ color: '#0A0A0A' }}>Free</span></div>
          <div className="flex justify-between font-bold pt-1.5 mt-1 border-t font-display text-base" style={{ borderColor: '#0A0A0A', color: '#0A0A0A' }}><span>Total</span><span>€56.90</span></div>
        </div>
        <div className="h-10 rounded-md flex items-center justify-center text-xs text-white font-bold mt-3" style={{ background: color }}>Place order</div>
      </div>
    </div>
  </DesktopFrame>,
];

// =================== PULSE — CREATOR ANALYTICS ===================

const PulseScreens = ({ color, accent }: { color: string; accent: string }) => [
  // 1. Dashboard overview
  <DesktopFrame key="ps1">
    <div className="h-full flex" style={{ background: '#FAFAFA' }}>
      <div className="w-44 flex flex-col p-3" style={{ background: '#FFFFFF', borderRight: '1px solid #F0F0F0' }}>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: color }}>
            <TrendingUp size={12} style={{ color: '#FFFFFF' }} />
          </div>
          <div className="font-display text-sm font-bold" style={{ color: '#0A0A0A' }}>Pulse</div>
        </div>
        <div className="rounded-lg p-2 flex items-center gap-2 mb-3" style={{ background: '#FAFAFA' }}>
          <div className="w-7 h-7 rounded-full" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
          <div className="flex-1">
            <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>@maya.creates</div>
            <div className="text-[8px]" style={{ color: '#737373' }}>184k followers</div>
          </div>
        </div>
        <div className="text-[9px] uppercase tracking-wider mb-1" style={{ color: '#737373' }}>OVERVIEW</div>
        {[{ l: 'Dashboard', a: true }, { l: 'Audience', a: false }, { l: 'Content', a: false }, { l: 'Revenue', a: false }, { l: 'Sponsorships', a: false }].map(n => (
          <div key={n.l} className="text-[10px] py-1.5 px-2 rounded flex items-center gap-2" style={{ background: n.a ? `${color}15` : 'transparent', color: n.a ? color : '#0A0A0A', fontWeight: n.a ? 'bold' : 'normal' }}>
            {n.l}
          </div>
        ))}
        <div className="text-[9px] uppercase tracking-wider mb-1 mt-3" style={{ color: '#737373' }}>PLATFORMS</div>
        {[{ l: 'Instagram', n: '124k', s: '#E1306C' }, { l: 'TikTok', n: '48k', s: '#000000' }, { l: 'YouTube', n: '12k', s: '#FF0000' }].map(p => (
          <div key={p.l} className="text-[10px] py-1.5 px-2 rounded flex items-center gap-2" style={{ color: '#0A0A0A' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: p.s }} />
            <span className="flex-1">{p.l}</span>
            <span style={{ color: '#737373' }}>{p.n}</span>
          </div>
        ))}
      </div>
      <div className="flex-1 p-4 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <div>
            <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>Hi Maya 👋</div>
            <div className="text-[10px]" style={{ color: '#737373' }}>Your audience grew by 4.2% this week</div>
          </div>
          <div className="flex gap-1 text-[10px]">
            {['7d', '30d', '90d', '1y'].map((t, i) => (
              <span key={t} className="px-2.5 py-1 rounded" style={{ background: i === 1 ? color : '#FFFFFF', color: i === 1 ? '#FFFFFF' : '#737373', border: i === 1 ? 'none' : '1px solid #F0F0F0' }}>{t}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-4 gap-2 mb-3">
          {[
            { l: 'Followers', v: '184,209', d: '+4.2%', i: Users, t: 'up' },
            { l: 'Total reach', v: '2.4M', d: '+12.8%', i: Eye, t: 'up' },
            { l: 'Engagement', v: '8.2%', d: '+0.4%', i: ThumbsUp, t: 'up' },
            { l: 'Revenue', v: '$3,420', d: '−2.1%', i: TrendingUp, t: 'down' },
          ].map(s => (
            <div key={s.l} className="rounded-lg p-2.5" style={{ background: '#FFFFFF', border: '1px solid #F0F0F0' }}>
              <div className="flex items-center justify-between mb-1">
                <s.i size={11} style={{ color: '#737373' }} />
                <span className="text-[9px] font-bold" style={{ color: s.t === 'up' ? color : '#EF4444' }}>{s.d}</span>
              </div>
              <div className="text-[9px]" style={{ color: '#737373' }}>{s.l}</div>
              <div className="font-display text-base font-bold" style={{ color: '#0A0A0A' }}>{s.v}</div>
            </div>
          ))}
        </div>
        <div className="rounded-lg p-3 flex-1" style={{ background: '#FFFFFF', border: '1px solid #F0F0F0' }}>
          <div className="flex justify-between items-center mb-2">
            <div className="text-[10px] uppercase tracking-widest font-bold" style={{ color: '#0A0A0A' }}>FOLLOWERS · 30 DAYS</div>
            <div className="flex gap-2 text-[9px]">
              <div className="flex items-center gap-1" style={{ color: '#737373' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />Instagram
              </div>
              <div className="flex items-center gap-1" style={{ color: '#737373' }}>
                <div className="w-2 h-2 rounded-full" style={{ background: '#000000' }} />TikTok
              </div>
            </div>
          </div>
          <div className="aspect-[16/4] relative">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 25" preserveAspectRatio="none">
              {[5, 10, 15, 20].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#F0F0F0" strokeWidth="0.2" />)}
              <path d="M0,18 L8,17 L16,15 L24,16 L32,12 L40,13 L48,10 L56,11 L64,8 L72,9 L80,6 L88,7 L96,4 L100,3" stroke={color} strokeWidth="1.2" fill="none" />
              <path d="M0,22 L8,21 L16,22 L24,20 L32,21 L40,19 L48,18 L56,17 L64,16 L72,15 L80,14 L88,13 L96,12 L100,11" stroke="#000000" strokeWidth="1.2" fill="none" />
            </svg>
          </div>
          <div className="flex justify-between text-[8px] mt-1" style={{ color: '#737373' }}>
            {['Apr 16', 'Apr 23', 'Apr 30', 'May 7', 'May 14'].map(d => <span key={d}>{d}</span>)}
          </div>
        </div>
      </div>
    </div>
  </DesktopFrame>,

  // 2. Top posts
  <DesktopFrame key="ps2">
    <div className="h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="px-5 py-3 border-b flex justify-between items-center" style={{ borderColor: '#F0F0F0' }}>
        <div>
          <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>Top performing content</div>
          <div className="text-[10px]" style={{ color: '#737373' }}>Last 30 days · ranked by engagement rate</div>
        </div>
        <div className="flex gap-1 text-[10px]">
          <span className="px-2.5 py-1 rounded text-white" style={{ background: color }}>All</span>
          <span className="px-2.5 py-1 rounded" style={{ background: '#FAFAFA', color: '#737373' }}>Reels</span>
          <span className="px-2.5 py-1 rounded" style={{ background: '#FAFAFA', color: '#737373' }}>Carousel</span>
          <span className="px-2.5 py-1 rounded" style={{ background: '#FAFAFA', color: '#737373' }}>Story</span>
        </div>
      </div>
      <div className="px-3 py-2 grid grid-cols-12 gap-2 text-[9px] uppercase tracking-wider font-bold border-b" style={{ borderColor: '#F0F0F0', color: '#737373', background: '#FAFAFA' }}>
        <span className="col-span-1">#</span><span className="col-span-4">Content</span><span className="col-span-2 text-right">Reach</span><span className="col-span-1 text-right">Likes</span><span className="col-span-1 text-right">Comments</span><span className="col-span-1 text-right">Saves</span><span className="col-span-2 text-right">Engage</span>
      </div>
      {[
        { i: 1, t: 'Carousel', c: '5 things I wish I knew before going freelance', d: 'May 12 · Instagram', r: '142k', l: '24.8k', cm: '1.2k', s: '8.4k', e: '23.4%', cl: color },
        { i: 2, t: 'Reel', c: 'Quick recipe — 5-minute pasta', d: 'May 8 · TikTok', r: '89k', l: '14.2k', cm: '482', s: '3.1k', e: '19.8%', cl: '#000000' },
        { i: 3, t: 'Carousel', c: 'My morning routine that actually works', d: 'May 4 · Instagram', r: '76k', l: '11.4k', cm: '892', s: '4.8k', e: '17.2%', cl: color },
        { i: 4, t: 'Reel', c: 'POV: trying to learn Italian', d: 'May 2 · Instagram', r: '124k', l: '18.9k', cm: '2.1k', s: '1.4k', e: '14.8%', cl: color },
        { i: 5, t: 'Story', c: 'Q&A: how I started monetizing', d: 'Apr 28 · Instagram', r: '34k', l: '4.2k', cm: '128', s: '892', e: '12.4%', cl: color },
        { i: 6, t: 'Reel', c: 'Underrated cafés in Paris', d: 'Apr 24 · TikTok', r: '52k', l: '6.4k', cm: '184', s: '1.2k', e: '11.8%', cl: '#000000' },
      ].map(p => (
        <div key={p.i} className="px-3 grid grid-cols-12 gap-2 py-2 text-[10px] items-center border-b" style={{ borderColor: '#F0F0F0' }}>
          <span className="col-span-1 font-mono font-bold" style={{ color: '#737373' }}>{p.i}</span>
          <div className="col-span-4 flex items-center gap-2">
            <div className="w-9 h-9 rounded shrink-0" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
            <div>
              <div className="font-bold leading-tight" style={{ color: '#0A0A0A' }}>{p.c}</div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.cl }} />
                <span className="text-[9px]" style={{ color: '#737373' }}>{p.t} · {p.d}</span>
              </div>
            </div>
          </div>
          <span className="col-span-2 text-right font-mono font-bold" style={{ color: '#0A0A0A' }}>{p.r}</span>
          <span className="col-span-1 text-right font-mono" style={{ color: '#737373' }}>{p.l}</span>
          <span className="col-span-1 text-right font-mono" style={{ color: '#737373' }}>{p.cm}</span>
          <span className="col-span-1 text-right font-mono" style={{ color: '#737373' }}>{p.s}</span>
          <span className="col-span-2 text-right font-bold" style={{ color }}>{p.e}</span>
        </div>
      ))}
    </div>
  </DesktopFrame>,

  // 3. Audience demographics
  <DesktopFrame key="ps3">
    <div className="h-full flex flex-col" style={{ background: '#FAFAFA' }}>
      <div className="px-5 py-3 border-b" style={{ borderColor: '#F0F0F0', background: '#FFFFFF' }}>
        <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>Who&apos;s watching</div>
        <div className="text-[10px]" style={{ color: '#737373' }}>184,209 followers · last 30 days</div>
      </div>
      <div className="grid grid-cols-12 gap-3 p-4 flex-1">
        <div className="col-span-7 grid grid-rows-2 gap-3">
          <div className="rounded-lg p-3" style={{ background: '#FFFFFF', border: '1px solid #F0F0F0' }}>
            <div className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#0A0A0A' }}>AGE & GENDER</div>
            <div className="space-y-1.5">
              {[{ a: '13–17', f: 8, m: 4 }, { a: '18–24', f: 28, m: 12 }, { a: '25–34', f: 22, m: 9 }, { a: '35–44', f: 8, m: 4 }, { a: '45+', f: 3, m: 2 }].map(g => (
                <div key={g.a} className="flex items-center gap-2 text-[9px]">
                  <span className="w-10" style={{ color: '#737373' }}>{g.a}</span>
                  <div className="flex-1 flex h-3.5 rounded-full overflow-hidden" style={{ background: '#FAFAFA' }}>
                    <div className="flex items-center justify-end pr-1.5 text-white font-bold text-[8px]" style={{ width: `${g.f * 2.5}%`, background: color }}>{g.f}%</div>
                    <div className="flex items-center justify-start pl-1.5 text-white font-bold text-[8px]" style={{ width: `${g.m * 2.5}%`, background: '#0A0A0A' }}>{g.m}%</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-2 text-[9px]">
              <div className="flex items-center gap-1.5" style={{ color: '#737373' }}><div className="w-2 h-2 rounded-full" style={{ background: color }} /> Female · 69%</div>
              <div className="flex items-center gap-1.5" style={{ color: '#737373' }}><div className="w-2 h-2 rounded-full" style={{ background: '#0A0A0A' }} /> Male · 31%</div>
            </div>
          </div>
          <div className="rounded-lg p-3" style={{ background: '#FFFFFF', border: '1px solid #F0F0F0' }}>
            <div className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#0A0A0A' }}>WHEN THEY&apos;RE ONLINE</div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 7 }).map((_, day) => (
                <div key={day} className="space-y-0.5">
                  <div className="text-[8px] text-center" style={{ color: '#737373' }}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day]}</div>
                  {Array.from({ length: 12 }).map((_, hour) => {
                    const intensity = Math.random();
                    return <div key={hour} className="aspect-square rounded-sm" style={{ background: color, opacity: intensity * 0.8 + 0.05 }} />;
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-5 grid grid-rows-2 gap-3">
          <div className="rounded-lg p-3" style={{ background: '#FFFFFF', border: '1px solid #F0F0F0' }}>
            <div className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#0A0A0A' }}>TOP COUNTRIES</div>
            <div className="space-y-1.5">
              {[{ c: '🇫🇷', n: 'France', p: 38 }, { c: '🇺🇸', n: 'United States', p: 18 }, { c: '🇬🇧', n: 'United Kingdom', p: 12 }, { c: '🇩🇪', n: 'Germany', p: 8 }, { c: '🇮🇹', n: 'Italy', p: 7 }].map(c => (
                <div key={c.n} className="flex items-center gap-2 text-[10px]">
                  <span>{c.c}</span>
                  <span className="w-20" style={{ color: '#0A0A0A' }}>{c.n}</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{ background: '#FAFAFA' }}>
                    <div className="h-full rounded-full" style={{ width: `${c.p * 2.5}%`, background: color }} />
                  </div>
                  <span className="font-bold w-8 text-right" style={{ color: '#0A0A0A' }}>{c.p}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg p-3" style={{ background: '#FFFFFF', border: '1px solid #F0F0F0' }}>
            <div className="text-[10px] uppercase tracking-widest mb-2 font-bold" style={{ color: '#0A0A0A' }}>TOP INTERESTS</div>
            <div className="flex flex-wrap gap-1.5">
              {[{ t: 'Lifestyle', s: 'lg' }, { t: 'Food', s: 'lg' }, { t: 'Travel', s: 'md' }, { t: 'Beauty', s: 'md' }, { t: 'Fashion', s: 'sm' }, { t: 'Wellness', s: 'sm' }, { t: 'Books', s: 'sm' }, { t: 'Photography', s: 'xs' }, { t: 'Coffee', s: 'xs' }, { t: 'Design', s: 'xs' }].map(t => (
                <div key={t.t} className="px-2 py-1 rounded-full" style={{ background: t.s === 'lg' ? color : t.s === 'md' ? `${color}80` : `${color}40`, color: t.s === 'lg' || t.s === 'md' ? '#FFFFFF' : '#0A0A0A', fontSize: t.s === 'lg' ? '11px' : t.s === 'md' ? '10px' : '9px' }}>
                  {t.t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </DesktopFrame>,

  // 4. Revenue / sponsorships
  <DesktopFrame key="ps4">
    <div className="h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="px-5 py-3 border-b flex justify-between items-center" style={{ borderColor: '#F0F0F0' }}>
        <div>
          <div className="text-[10px]" style={{ color: '#737373' }}>REVENUE · LAST 30 DAYS</div>
          <div className="font-display text-2xl font-bold flex items-baseline gap-2" style={{ color: '#0A0A0A' }}>
            $3,420.00<span className="text-xs font-mono" style={{ color: '#EF4444' }}>−2.1%</span>
          </div>
        </div>
        <div className="flex gap-2 text-[10px]">
          <div className="px-3 py-1.5 rounded border flex items-center gap-1" style={{ borderColor: '#F0F0F0', color: '#0A0A0A' }}>Export</div>
          <div className="px-3 py-1.5 rounded text-white" style={{ background: color }}>+ Add deal</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 p-4 border-b" style={{ borderColor: '#F0F0F0' }}>
        {[{ l: 'Sponsorships', v: '$2,400', p: 70, c: color }, { l: 'Affiliate', v: '$680', p: 20, c: accent }, { l: 'Ad revenue', v: '$340', p: 10, c: '#737373' }].map(s => (
          <div key={s.l} className="rounded-lg p-3" style={{ background: '#FAFAFA' }}>
            <div className="flex justify-between items-center">
              <div className="text-[10px]" style={{ color: '#737373' }}>{s.l}</div>
              <div className="text-[9px] font-bold" style={{ color: s.c }}>{s.p}%</div>
            </div>
            <div className="font-display text-xl font-bold mt-1" style={{ color: '#0A0A0A' }}>{s.v}</div>
            <div className="h-1 rounded-full mt-2" style={{ background: '#E5E5E5' }}>
              <div className="h-full rounded-full" style={{ width: `${s.p}%`, background: s.c }} />
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-2 text-[10px] uppercase tracking-widest font-bold" style={{ color: '#0A0A0A' }}>ACTIVE PARTNERSHIPS · 4</div>
      <div className="px-5 space-y-1.5 pb-4 flex-1">
        {[
          { b: 'Glossier', d: 'Beauty drop · 1 reel + 1 carousel', a: '$1,200', s: 'In progress', dl: 'Due May 28', t: 'progress' },
          { b: 'Aesop', d: 'Skincare collab · 3 stories + 1 reel', a: '$800', s: 'Approved', dl: 'Posts Jun 4', t: 'approved' },
          { b: 'Notion', d: 'App promotion · 1 carousel', a: '$400', s: 'Pending review', dl: '—', t: 'pending' },
          { b: 'Kettle & Fire', d: 'Food brand · 2 reels', a: '$600', s: 'Negotiating', dl: '—', t: 'negotiating' },
        ].map((p, i) => (
          <div key={i} className="rounded-lg p-3 flex items-center gap-3" style={{ background: '#FAFAFA' }}>
            <div className="w-8 h-8 rounded font-display text-xs font-bold flex items-center justify-center" style={{ background: color, color: '#FFFFFF' }}>{p.b.slice(0,1)}</div>
            <div className="flex-1">
              <div className="text-[11px] font-bold" style={{ color: '#0A0A0A' }}>{p.b}</div>
              <div className="text-[9px]" style={{ color: '#737373' }}>{p.d}</div>
            </div>
            <div className="text-[9px] px-2 py-1 rounded" style={{
              background: p.t === 'approved' ? '#D1FAE5' : p.t === 'progress' ? '#FEF3C7' : p.t === 'pending' ? '#DBEAFE' : '#F3F4F6',
              color: p.t === 'approved' ? '#065F46' : p.t === 'progress' ? '#92400E' : p.t === 'pending' ? '#1E40AF' : '#374151'
            }}>{p.s}</div>
            <div className="text-[9px] w-20 text-right" style={{ color: '#737373' }}>{p.dl}</div>
            <div className="font-display text-sm font-bold w-16 text-right" style={{ color: '#0A0A0A' }}>{p.a}</div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
];

// =================== PROJECT PANEL ===================

function ProjectPanel({ screens, type, color: _color }: { screens: React.ReactElement[]; type: 'mobile' | 'desktop'; color: string }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = screens.length;
  const panelHeight = type === 'mobile' ? 580 : 520;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx(p => (p + 1) % total), 2800);
    return () => clearInterval(id);
  }, [paused, total]);

  const stop = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); };
  const prev = (e: React.MouseEvent) => { stop(e); setIdx(p => (p - 1 + total) % total); };
  const next = (e: React.MouseEvent) => { stop(e); setIdx(p => (p + 1) % total); };
  const goTo = (i: number) => (e: React.MouseEvent) => { stop(e); setIdx(i); };

  return (
    <div className="relative w-full" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative overflow-hidden rounded-2xl" style={{ height: `${panelHeight}px`, background: 'rgba(0, 0, 0, 0.15)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
        {screens.map((s, i) => (
          <div key={i} className={`absolute inset-0 flex transition-opacity duration-700 ease-in-out ${type === 'desktop' ? 'items-stretch justify-center p-1 sm:p-2' : 'items-center justify-center p-8'}`} style={{ opacity: i === idx ? 1 : 0, pointerEvents: i === idx ? 'auto' : 'none' }}>
            <div className={`screen-frame ${type === 'desktop' ? '!w-full min-h-0 flex justify-center' : ''}`}>{s}</div>
          </div>
        ))}
        <button onClick={prev} className="panel-arrow panel-arrow-left" aria-label="Previous"><ChevronLeft size={20} /></button>
        <button onClick={next} className="panel-arrow panel-arrow-right" aria-label="Next"><ChevronRight size={20} /></button>
        <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full font-mono text-xs z-30 tracking-wider" style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', color: '#FFFFFF' }}>
          {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {screens.map((_, i) => (
          <button key={i} onClick={goTo(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? 'w-10' : 'w-4 hover:w-6'}`} style={{ background: i === idx ? '#FFFFFF' : 'rgba(255,255,255,0.4)' }} aria-label={`Go to slide ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

// =================== MAIN ===================

type PortfolioProject = {
  n: string;
  year: string;
  title: string;
  client: string;
  desc: string;
  color: string;
  accent: string;
  screens: (args: { color: string; accent: string }) => React.ReactElement[];
  type: 'mobile' | 'desktop';
  featured?: boolean;
};

export default function Home() {
  const [time, setTime] = useState('');
  const [revealed, setRevealed] = useState<Set<string>>(new Set());

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Tunis', hour: '2-digit', minute: '2-digit' }));
    tick();
    const i = setInterval(tick, 30000);
    return () => clearInterval(i);
  }, []);

  const observe = useCallback((el: HTMLElement | null, id: string) => {
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setRevealed(p => new Set([...p, id])); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
  }, []);

  const projects: PortfolioProject[] = [
    { n: '01', year: '2025', title: 'Voyverse', client: 'Marketing Site', desc: 'Landing, services, and testimonials — considered brand storytelling for a modern company', color: '#7C3AED', accent: '#C4B5FD', screens: VoyverseScreens, type: 'desktop', featured: true },
    { n: '02', year: '2025', title: 'Wayzello', client: 'Collaboration & Tasks', desc: 'A focused workspace for teams to plan, organize, and ship together', color: '#1D4ED8', accent: '#93C5FD', screens: WayzelloScreens, type: 'desktop' },
    { n: '03', year: '2024', title: 'VentHub', client: 'Events & Discovery · Mobile', desc: 'Find, save, and book upcoming experiences nearby', color: '#5669FF', accent: '#22D3EE', screens: VentHubScreens, type: 'mobile' },
    { n: '04', year: '2024', title: 'Bloom', client: 'Wellness · Mobile App', desc: 'Daily meditation, mood tracking, and mindfulness for busy lives', color: '#10B981', accent: '#A7F3D0', screens: BloomScreens, type: 'mobile' },
    { n: '05', year: '2024', title: 'Brewly', client: 'E-commerce · Coffee Subscription', desc: 'Single-origin beans from indie roasters — with a build-your-own subscription flow', color: '#92400E', accent: '#FCD34D', screens: BrewlyScreens, type: 'desktop' },
    { n: '06', year: '2023', title: 'Pulse', client: 'Creator Analytics · Web App', desc: 'A simple analytics dashboard for content creators across Instagram, TikTok, and YouTube', color: '#EC4899', accent: '#FBCFE8', screens: PulseScreens, type: 'desktop' },
  ];

  const capabilities = [
    { n: '01', title: 'Front-end', list: ['Next.js & React', 'TypeScript', 'Tailwind & CSS', 'Component libraries'] },
    { n: '02', title: 'Product Design', list: ['UX research & strategy', 'Information architecture', 'Interaction design', 'Design systems'] },
    { n: '03', title: 'Brand & Identity', list: ['Visual identity', 'Logo & wordmark', 'Brand guidelines', 'Art direction'] },
    { n: '04', title: 'Motion', list: ['Micro-interactions', 'Page transitions', 'Loading states', 'Brand motion'] },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700&family=Hanken+Grotesk:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        .font-display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.045em; font-variation-settings: 'opsz' 96; }
        .font-body { font-family: 'Hanken Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        ::selection { background: #0A0A0A; color: #FAFAF6; }
        @keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .rise { animation: rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes word-slide { from { opacity: 0; transform: translateY(100%); } to { opacity: 1; transform: translateY(0); } }
        .word { display: inline-block; animation: word-slide 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .word-wrap { display: inline-block; overflow: hidden; padding-bottom: 0.05em; vertical-align: bottom; }
        @keyframes pulse-dot { 0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); transform: scale(1); } 50% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); transform: scale(1.05); } }
        .pulse-dot { animation: pulse-dot 2.2s ease-in-out infinite; }
        @keyframes marquee-x { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { animation: marquee-x 40s linear infinite; }
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .link-arrow { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .link-group:hover .link-arrow { transform: translate(4px, -4px); }
        .underline-grow { background-image: linear-gradient(currentColor, currentColor); background-size: 0% 1.5px; background-repeat: no-repeat; background-position: 0 100%; transition: background-size 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .underline-grow:hover { background-size: 100% 1.5px; }
        .screen-frame { transform-origin: center center; transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); display: flex; align-items: center; justify-content: center; }
        .screen-frame:hover { transform: scale(1.03); }
        .panel-arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 48px; height: 48px; border-radius: 50%; background: rgba(255, 255, 255, 0.2); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.3); color: white; display: flex; align-items: center; justify-content: center; cursor: pointer; opacity: 0; transition: opacity 0.4s, background 0.3s, color 0.3s, transform 0.3s; z-index: 30; }
        .panel-arrow-left { left: 20px; }
        .panel-arrow-right { right: 20px; }
        .project-tile:hover .panel-arrow, .featured-tile:hover .panel-arrow { opacity: 1; }
        .panel-arrow:hover { background: #FFFFFF; color: #0A0A0A; transform: translateY(-50%) scale(1.1); }
        .project-tile { transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
        .project-tile:hover { transform: translateY(-4px); }
        .project-tile .arrow-circle { transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .project-tile:hover .arrow-circle { background: #0A0A0A !important; color: #FAFAF6 !important; transform: rotate(45deg); }
        .featured-tile { transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
        .featured-tile:hover { transform: translateY(-2px); }
        .email-toggle { width: 64px; height: 64px; transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
        .email-toggle:hover { width: 480px; }
        .email-icon-default { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: 1; transform: scale(1) rotate(0deg); transition: opacity 0.3s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .email-toggle:hover .email-icon-default { opacity: 0; transform: scale(0.4) rotate(-90deg); }
        .email-full { opacity: 0; transform: translateX(12px); transition: opacity 0.5s 0.2s, transform 0.6s 0.15s cubic-bezier(0.16, 1, 0.3, 1); }
        .email-toggle:hover .email-full { opacity: 1; transform: translateX(0); }
        @media (hover: none) { .email-toggle { width: auto; padding: 0 28px; } .email-icon-default { display: none; } .email-full { opacity: 1; transform: none; } }
        .global-noise::before { content: ''; position: fixed; inset: 0; pointer-events: none; opacity: 0.04; mix-blend-mode: multiply; z-index: 100; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
      `}</style>

      <div className="font-body global-noise relative min-h-screen overflow-x-hidden" style={{ background: '#FAFAF6', color: '#0A0A0A' }}>

        <nav className="sticky top-0 z-40 backdrop-blur-md border-b" style={{ borderColor: 'rgba(10,10,10,0.06)', background: 'rgba(250,250,246,0.85)' }}>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0" style={{ background: '#0A0A0A' }}>
                    <Image
                      src="/me.jpg"
                      alt="Malek Youssef"
                      fill
                      className="object-cover"
                      sizes="32px"
                      quality={90}
                    />
                  </div>
                  <div className="font-display text-base font-semibold">Malek Youssef</div>
                  <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-full" style={{ background: 'rgba(16, 185, 129, 0.08)' }}>
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inset-0 rounded-full pulse-dot" style={{ background: '#10B981' }} />
                  <span className="relative w-1.5 h-1.5 rounded-full" style={{ background: '#10B981' }} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: '#047857' }}>Available · 2026</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-7 text-sm font-medium">
              {['Work', 'Capabilities', 'About'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="underline-grow" style={{ color: '#0A0A0A' }}>{item}</a>
              ))}
            </div>
            <a href="#contact" className="link-group flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{ background: '#0A0A0A', color: '#FAFAF6' }}>
              Start a project<ArrowUpRight size={14} className="link-arrow" />
            </a>
          </div>
        </nav>

        <section className="relative px-6 lg:px-12 pt-16 lg:pt-24 pb-20 lg:pb-28">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-9">
                <div className="rise font-mono text-xs uppercase tracking-wider mb-8" style={{ color: '#737373' }}>
                  ◆ Front-end Developer · Tunis · {time || '—'}
                </div>
                <h1 className="font-display font-medium leading-[0.92]" style={{ fontSize: 'clamp(2.5rem, 8vw, 8rem)' }}>
                  <div>
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.1s' }}>Designing</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.2s' }}>the</span></span>{' '}
                    <span className="word-wrap"><span className="word italic" style={{ animationDelay: '0.3s', fontWeight: 300 }}>vision.</span></span>
                  </div>
                  <div>
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.4s' }}>Building</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.5s' }}>the</span></span>{' '}
                    <span className="word-wrap"><span className="word italic" style={{ animationDelay: '0.6s', fontWeight: 300 }}>experience.</span></span>
                  </div>
                  <div>
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.7s' }}>Shipping</span></span>{' '}
                    <span className="word-wrap"><span className="word italic" style={{ animationDelay: '0.8s', fontWeight: 300 }}>the result.</span></span>
                  </div>
                </h1>
              </div>
              <div className="rise lg:col-span-3 space-y-20" style={{ animationDelay: '1.2s' }}>
                <div className="flex justify-center pt-20 pb-1 mb-5">
                  <div className="relative w-40 h-40 rounded-full overflow-hidden" style={{ background: '#0A0A0A' }}>
                    <Image
                      src="/me.jpg"
                      alt="Malek Youssef"
                      fill
                      className="object-cover"
                      sizes="160px"
                      quality={95}
                      priority
                    />
                  </div>
                </div>
                <p className="text-base leading-relaxed" style={{ color: '#404040' }}>
                  Front-end developer with <span style={{ color: '#0A0A0A' }}>2 years</span> in Next.js and React. I build clean, modern interfaces — landing pages, mobile apps, e-commerce, and dashboards.
                </p>
                <a href="#work" className="link-group inline-flex items-center gap-1.5 text-sm font-medium pb-1 border-b border-current">
                  Selected work below<ArrowRight size={14} className="link-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-6 border-y overflow-hidden" style={{ borderColor: 'rgba(10,10,10,0.08)' }}>
          <div className="flex whitespace-nowrap marquee-track">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center shrink-0 gap-10 px-5 font-mono text-xs uppercase tracking-wider" style={{ color: '#737373' }}>
                {['Next.js', 'React', 'TypeScript', 'Tailwind', 'Figma', 'Front-end Engineering', 'Design Systems', 'Motion', 'Typography', 'Prototyping'].map(s => (
                  <span key={s} className="flex items-center gap-10">{s}<span style={{ color: '#0A0A0A' }}>✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="relative px-6 lg:px-12 py-20 lg:py-28" ref={el => observe(el, 'work-header')}>
          <div className="max-w-[1400px] mx-auto">
            <div className={`reveal ${revealed.has('work-header') ? 'visible' : ''} mb-12`}>
              <div className="font-mono text-xs uppercase tracking-wider mb-3" style={{ color: '#737373' }}>◆ Selected Work · 2023—2025</div>
              <h2 className="font-display text-3xl lg:text-5xl font-medium leading-tight">
                Designs that <span className="italic font-light">ship</span>.
              </h2>
            </div>
            <div className="space-y-8 lg:space-y-10">
              {projects.map((p, idx) => {
                const screensList = p.screens({ color: p.color, accent: p.accent });
                const isFeatured = p.featured;
                return (
                  <div key={p.n} ref={el => observe(el, `proj-${idx}`)} className={`reveal ${revealed.has(`proj-${idx}`) ? 'visible' : ''} ${isFeatured ? 'featured-tile' : 'project-tile'} group rounded-3xl overflow-hidden flex flex-col relative`} style={{ background: p.color, color: '#FFFFFF', transitionDelay: `${idx * 0.06}s` }}>
                    <a href="#" className="block px-8 lg:px-12 pt-8 lg:pt-10 pb-6">
                      <div className="flex justify-between items-start gap-6">
                        <div className="flex-1">
                          <div className="font-mono text-xs flex items-center gap-2 opacity-90 mb-3">
                            <span>{p.n}</span><span>·</span><span>{p.year}</span>
                            {isFeatured && <span className="ml-2 px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider" style={{ background: 'rgba(255,255,255,0.15)' }}>Featured</span>}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider opacity-80 mb-2">{p.client}</div>
                          <h3 className={`font-display ${isFeatured ? 'text-5xl lg:text-7xl' : 'text-3xl lg:text-5xl'} font-medium leading-[0.95]`}>{p.title}</h3>
                          <p className={`${isFeatured ? 'text-base lg:text-lg' : 'text-sm'} mt-2 opacity-85 max-w-xl`}>{p.desc}</p>
                        </div>
                        <div className="arrow-circle w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
                          <ArrowUpRight size={16} />
                        </div>
                      </div>
                    </a>
                    <div className="flex-1 px-8 lg:px-12 pb-10 lg:pb-12 flex items-center justify-center">
                      <div className="w-full" style={{ maxWidth: p.type === 'mobile' ? '700px' : '900px' }}>
                        <ProjectPanel screens={screensList} type={p.type} color={p.color} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="capabilities" className="relative px-6 lg:px-12 py-20 lg:py-28 border-t" style={{ borderColor: 'rgba(10,10,10,0.08)' }} ref={el => observe(el, 'cap-header')}>
          <div className="max-w-[1400px] mx-auto">
            <div className={`reveal ${revealed.has('cap-header') ? 'visible' : ''} mb-14`}>
              <div className="font-mono text-xs uppercase tracking-wider mb-3" style={{ color: '#737373' }}>◆ Capabilities</div>
              <h2 className="font-display text-3xl lg:text-5xl font-medium leading-tight max-w-3xl">
                Four <span className="italic font-light">disciplines</span>, one practice.
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(10,10,10,0.08)' }}>
              {capabilities.map((c, i) => (
                <div key={c.n} ref={el => observe(el, `cap-${i}`)} className={`reveal ${revealed.has(`cap-${i}`) ? 'visible' : ''} p-7 lg:p-9 group transition-colors duration-500 hover:bg-black hover:text-white`} style={{ background: '#FAFAF6', transitionDelay: `${i * 0.1}s`, minHeight: '320px' }}>
                  <div className="flex justify-between items-start mb-8">
                    <span className="font-mono text-xs" style={{ opacity: 0.5 }}>{c.n}</span>
                    <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl font-medium mb-6">{c.title}</h3>
                  <ul className="space-y-2">
                    {c.list.map(item => (
                      <li key={item} className="text-sm flex items-center gap-2" style={{ opacity: 0.85 }}>
                        <span className="w-1 h-1 rounded-full bg-current" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="relative px-6 lg:px-12 py-20 lg:py-28 border-t" style={{ borderColor: 'rgba(10,10,10,0.08)' }} ref={el => observe(el, 'about')}>
          <div className={`reveal ${revealed.has('about') ? 'visible' : ''} max-w-[1400px] mx-auto`}>
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-3">
                <div className="font-mono text-xs uppercase tracking-wider" style={{ color: '#737373' }}>◆ Approach</div>
              </div>
              <div className="lg:col-span-9">
                <p className="font-display text-2xl lg:text-4xl font-medium leading-[1.25] mb-6">
                  I work with <span className="italic font-light">founders</span> and <span className="italic font-light">product teams</span> who care about the gap between concept and shipped code — and I close it.
                </p>
                <p className="text-base lg:text-lg leading-relaxed max-w-2xl" style={{ color: '#404040' }}>
                  Based in Tunis. Three years building modern web experiences with Next.js, React, and TypeScript. I&apos;ve shipped marketing sites, mobile apps, e-commerce flows, and creator tools — for both clients and side projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative px-6 lg:px-12 py-24 lg:py-40" style={{ background: '#0A0A0A', color: '#FAFAF6' }}>
          <div className="relative max-w-[1400px] mx-auto" ref={el => observe(el, 'contact')}>
            <div className={`reveal ${revealed.has('contact') ? 'visible' : ''}`}>
              <div className="font-mono text-xs uppercase tracking-wider mb-8 opacity-70">◆ Available for projects · 2026</div>
              <h2 className="font-display font-medium leading-[0.92] mb-14" style={{ fontSize: 'clamp(3rem, 12vw, 12rem)' }}>
                Let&apos;s make<br /><span className="italic font-light">something stunning.</span>
              </h2>
              <div className="flex flex-wrap items-center gap-4 mb-16">
                <a href="mailto:maleek.youssef2015@outlook.com" className="email-toggle group relative inline-flex items-center justify-center rounded-full overflow-hidden" style={{ background: '#FAFAF6', color: '#0A0A0A' }} aria-label="Send an email">
                  <span className="email-icon-default"><Mail size={22} strokeWidth={1.8} /></span>
                  <span className="email-full flex items-center gap-3 px-7">
                    <Mail size={18} />
                    <span className="font-display text-base font-medium whitespace-nowrap">maleek.youssef2015@outlook.com</span>
                    <ArrowUpRight size={18} className="link-arrow" />
                  </span>
                </a>
                
              </div>
            </div>
          </div>
        </section>

        <footer className="relative px-6 lg:px-12 py-8" style={{ background: '#0A0A0A', color: '#FAFAF6', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center font-mono text-[10px] uppercase tracking-wider opacity-60">
            <span>© 2026 Malek Youssef · All rights reserved</span>
            <span>Designed in Figma · Built in Next.js</span>
            <span>Made in Tunis 🇹🇳</span>
          </div>
        </footer>
      </div>
    </>
  );
}