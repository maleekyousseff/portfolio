"use client";

import { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ArrowRight, Mail, Plus, Search, Heart, Play, ShoppingBag, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';

// =================== FRAMES — NOW BIG ===================

const DesktopFrame = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full max-w-[580px] aspect-[16/10] rounded-xl shadow-2xl overflow-hidden flex flex-col shrink-0" style={{ background: '#FFFFFF' }}>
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

// =================== PROJECT SCREENS ===================

const HawaScreens = ({ color, accent }: { color: string; accent: string }) => [
  <DesktopFrame key="h1">
    <div className="p-6 h-full flex flex-col" style={{ background: '#FAFAF6' }}>
      <div className="flex justify-between items-center">
        <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>HAWA</div>
        <div className="flex gap-5 text-xs" style={{ color: '#0A0A0A' }}><span>Work</span><span>Studio</span><span>Journal</span><span>Contact</span></div>
      </div>
      <div className="flex-1 flex flex-col justify-center px-2">
        <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color }}>◆ Creative Studio · Est. 2018</div>
        <div className="font-display text-4xl leading-[0.95] font-medium" style={{ color: '#0A0A0A' }}>We design <span className="italic font-light" style={{ color }}>brave</span><br />brands.</div>
        <div className="text-xs mt-3 max-w-md" style={{ color: '#737373' }}>An independent studio for ambitious clients. Brand identity, packaging, art direction.</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        <div className="aspect-square rounded" style={{ background: color }} />
        <div className="aspect-square rounded" style={{ background: accent }} />
        <div className="aspect-square rounded" style={{ background: '#0A0A0A' }} />
        <div className="aspect-square rounded" style={{ background: '#FBBF24' }} />
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="h2">
    <div className="p-6 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[10px] uppercase tracking-widest mb-4" style={{ color: '#737373' }}>SELECTED WORK · 2024</div>
      <div className="grid grid-cols-2 gap-3 flex-1">
        {[{ c: color, l: 'Vela', t: 'Maritime brand' }, { c: accent, l: 'Norma', t: 'Restaurant ID' }, { c: '#0A0A0A', l: 'Forge', t: 'Tech startup' }, { c: '#FBBF24', l: 'Atlas', t: 'Travel app' }].map(p => (
          <div key={p.l} className="rounded-lg relative overflow-hidden p-3 flex flex-col justify-end" style={{ background: p.c }}>
            <div className="text-base font-bold" style={{ color: p.c === '#FBBF24' || p.c === accent ? '#0A0A0A' : '#FFFFFF' }}>{p.l}</div>
            <div className="text-[10px]" style={{ color: p.c === '#FBBF24' || p.c === accent ? '#0A0A0A' : '#FFFFFFC0' }}>{p.t}</div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="h3">
    <div className="h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="aspect-[16/9] flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }}>
        <div className="font-display text-6xl font-medium italic" style={{ color: '#FFFFFF' }}>Vela.</div>
      </div>
      <div className="p-5 flex-1">
        <div className="text-[10px] uppercase tracking-widest" style={{ color }}>CASE 01 · 2024</div>
        <div className="font-display text-2xl font-medium mt-1" style={{ color: '#0A0A0A' }}>A maritime rebrand</div>
        <div className="space-y-1.5 mt-3">
          <div className="h-1.5 w-full rounded" style={{ background: '#E5E5E5' }} />
          <div className="h-1.5 w-3/4 rounded" style={{ background: '#E5E5E5' }} />
        </div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="h4">
    <div className="p-6 h-full flex flex-col" style={{ background: '#FAFAF6' }}>
      <div className="text-[10px] uppercase tracking-widest mb-3" style={{ color: '#737373' }}>STUDIO · 12 PEOPLE</div>
      <div className="font-display text-2xl italic font-light leading-tight" style={{ color: '#0A0A0A' }}>We&apos;re a small studio with <span style={{ color }}>big</span> ambitions.</div>
      <div className="grid grid-cols-6 gap-2 mt-5">
        {[1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
          <div key={i} className="aspect-square rounded-full" style={{ background: i % 3 === 0 ? color : i % 2 === 0 ? accent : '#E5E5E5' }} />
        ))}
      </div>
      <div className="mt-auto grid grid-cols-3 gap-3 pt-4 border-t" style={{ borderColor: '#E5E5E5' }}>
        <div><div className="font-display text-2xl font-bold" style={{ color }}>50+</div><div className="text-[10px]" style={{ color: '#737373' }}>Projects</div></div>
        <div><div className="font-display text-2xl font-bold" style={{ color }}>12</div><div className="text-[10px]" style={{ color: '#737373' }}>Awards</div></div>
        <div><div className="font-display text-2xl font-bold" style={{ color }}>6</div><div className="text-[10px]" style={{ color: '#737373' }}>Years</div></div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="h5">
    <div className="p-6 h-full flex flex-col justify-between" style={{ background: color }}>
      <div className="text-[10px] uppercase tracking-widest" style={{ color: '#FFFFFFB0' }}>◆ GET IN TOUCH</div>
      <div className="font-display text-4xl font-medium leading-none" style={{ color: '#FFFFFF' }}>Let&apos;s<br />make<br /><span className="italic font-light">something.</span></div>
      <div className="space-y-2">
        <div className="h-9 rounded flex items-center px-3 text-xs" style={{ background: '#FFFFFF20', color: '#FFFFFF' }}>hello@hawa.studio →</div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-7 rounded text-[10px] flex items-center justify-center" style={{ background: '#FFFFFF20', color: '#FFFFFF' }}>Instagram</div>
          <div className="h-7 rounded text-[10px] flex items-center justify-center" style={{ background: '#FFFFFF20', color: '#FFFFFF' }}>Are.na</div>
          <div className="h-7 rounded text-[10px] flex items-center justify-center" style={{ background: '#FFFFFF20', color: '#FFFFFF' }}>Linkedin</div>
        </div>
      </div>
    </div>
  </DesktopFrame>,
];

const OleaScreens = ({ color, accent }: { color: string; accent: string }) => [
  <DesktopFrame key="o1">
    <div className="h-full flex flex-col" style={{ background: '#FAFAF6' }}>
      <div className="px-5 py-3 flex justify-between items-center border-b shrink-0" style={{ borderColor: '#E5E5E5', background: '#FFFFFF' }}>
        <div className="font-display text-lg font-bold" style={{ color: '#0A0A0A' }}>Olea.</div>
        <div className="flex gap-4 text-xs" style={{ color: '#737373' }}><span>Shop</span><span>Producers</span><span>Story</span><span>Journal</span></div>
        <div className="flex gap-3"><Search size={14} style={{ color: '#737373' }} /><ShoppingBag size={14} style={{ color }} /></div>
      </div>
      <div className="flex-1 flex">
        <div className="flex-1 p-6 flex flex-col justify-center">
          <div className="text-[10px] uppercase tracking-widest" style={{ color }}>NEW SEASON · 2024</div>
          <div className="font-display text-3xl font-medium mt-2 leading-tight" style={{ color: '#0A0A0A' }}>From the<br />Mediterranean,<br /><span className="italic font-light">to your table.</span></div>
          <div className="h-9 w-32 rounded-md flex items-center justify-center text-xs mt-4 text-white" style={{ background: color }}>Shop now →</div>
        </div>
        <div className="w-1/2" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="o2">
    <div className="p-5 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="flex justify-between items-center mb-4">
        <div className="text-[10px] uppercase tracking-widest" style={{ color: '#737373' }}>OLIVE OIL · 24 PRODUCTS</div>
        <div className="text-xs" style={{ color: '#737373' }}>Sort: Featured ▾</div>
      </div>
      <div className="grid grid-cols-3 gap-3 flex-1">
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="flex flex-col">
            <div className="aspect-square rounded-md mb-2" style={{ background: i % 2 === 0 ? `linear-gradient(135deg, ${color}, ${accent})` : `linear-gradient(135deg, ${accent}, ${color})` }} />
            <div className="text-xs" style={{ color: '#0A0A0A' }}>Toscana DOP</div>
            <div className="text-xs font-bold" style={{ color }}>€{14 + i * 2}.50</div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="o3">
    <div className="h-full flex" style={{ background: '#FFFFFF' }}>
      <div className="w-1/2" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
      <div className="w-1/2 p-6 flex flex-col justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color }}>OLIVE OIL · ITALY</div>
          <div className="font-display text-2xl font-medium leading-tight mt-2" style={{ color: '#0A0A0A' }}>Toscana DOP<br />500ml</div>
          <div className="font-display text-3xl font-bold mt-3" style={{ color: '#0A0A0A' }}>€18.50</div>
          <div className="space-y-1.5 mt-4">
            <div className="h-1.5 w-full rounded" style={{ background: '#E5E5E5' }} />
            <div className="h-1.5 w-4/5 rounded" style={{ background: '#E5E5E5' }} />
            <div className="h-1.5 w-3/5 rounded" style={{ background: '#E5E5E5' }} />
          </div>
        </div>
        <div className="h-10 rounded-md text-xs flex items-center justify-center text-white" style={{ background: color }}>Add to cart</div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="o4">
    <div className="h-full flex flex-col" style={{ background: '#FAFAF6' }}>
      <div className="aspect-[16/8]" style={{ background: `linear-gradient(135deg, ${accent}, ${color})` }} />
      <div className="p-5 flex-1">
        <div className="text-[10px] uppercase tracking-widest" style={{ color }}>PRODUCER · #14</div>
        <div className="font-display text-xl font-medium mt-1" style={{ color: '#0A0A0A' }}>Famiglia Rosselli</div>
        <div className="text-xs mt-1" style={{ color: '#737373' }}>Toscana, Italy · Since 1947</div>
        <div className="space-y-1 mt-3">
          <div className="h-1 w-full rounded" style={{ background: '#D4D4D4' }} />
          <div className="h-1 w-5/6 rounded" style={{ background: '#D4D4D4' }} />
          <div className="h-1 w-3/4 rounded" style={{ background: '#D4D4D4' }} />
        </div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="o5">
    <div className="p-5 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[10px] uppercase tracking-widest mb-3" style={{ color: '#737373' }}>YOUR BAG · 3 ITEMS</div>
      <div className="space-y-2.5 flex-1">
        {[{ n: 'Toscana DOP 500ml', p: '€18.50' }, { n: 'Sicilia Bio 250ml', p: '€22.00' }, { n: 'Aceitunas Verdes', p: '€8.50' }].map(i => (
          <div key={i.n} className="flex gap-3 items-center pb-2.5 border-b" style={{ borderColor: '#F0F0F0' }}>
            <div className="w-12 h-12 rounded-md" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
            <div className="flex-1">
              <div className="text-xs" style={{ color: '#0A0A0A' }}>{i.n}</div>
              <div className="text-[10px]" style={{ color: '#737373' }}>×1</div>
            </div>
            <div className="text-xs font-bold" style={{ color: '#0A0A0A' }}>{i.p}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t" style={{ borderColor: '#0A0A0A' }}>
        <div className="flex justify-between mb-2">
          <span className="text-xs" style={{ color: '#0A0A0A' }}>Total</span>
          <span className="font-display text-lg font-bold" style={{ color: '#0A0A0A' }}>€49.00</span>
        </div>
        <div className="h-9 rounded-md text-xs flex items-center justify-center text-white" style={{ background: color }}>Checkout →</div>
      </div>
    </div>
  </DesktopFrame>,
];

const FieldNotesScreens = ({ color, accent }: { color: string; accent: string }) => [
  <DesktopFrame key="f1">
    <div className="p-6 h-full flex flex-col" style={{ background: '#FFFAF0' }}>
      <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: '#0A0A0A' }}>
        <div className="font-display text-sm font-bold tracking-[0.2em]" style={{ color: '#0A0A0A' }}>FIELD NOTES</div>
        <div className="text-[10px]" style={{ color: '#737373' }}>ISSUE 14 · WINTER 2025</div>
      </div>
      <div className="flex-1 flex flex-col justify-center text-center">
        <div className="text-[10px] uppercase tracking-widest" style={{ color }}>FEATURED ESSAY</div>
        <div className="font-display text-5xl font-light italic leading-none mt-2" style={{ color: '#0A0A0A' }}>On quiet<br />interfaces.</div>
        <div className="text-xs mt-4" style={{ color: '#737373' }}>BY V. — 12 MIN READ</div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="f2">
    <div className="p-5 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[10px] uppercase tracking-widest mb-4" style={{ color: '#737373' }}>RECENT · ISSUE 14</div>
      <div className="space-y-3 flex-1">
        {['On quiet interfaces', 'The end of the homepage', 'Designing in dialogue', 'A grammar of gestures'].map((t, i) => (
          <div key={t} className="pb-3 border-b" style={{ borderColor: '#F0F0F0' }}>
            <div className="text-[10px] uppercase tracking-wider" style={{ color }}>ESSAY</div>
            <div className="font-display text-base font-medium italic mt-1" style={{ color: '#0A0A0A' }}>{t}</div>
            <div className="text-[10px] mt-1" style={{ color: '#737373' }}>{8 + i * 2} min read · By V.</div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="f3">
    <div className="p-7 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[10px]" style={{ color }}>ESSAY · 12 MIN</div>
      <div className="font-display text-2xl font-light italic mt-1 leading-none" style={{ color: '#0A0A0A' }}>On quiet<br />interfaces.</div>
      <div className="space-y-1.5 mt-4">
        <div className="h-1.5 w-full rounded" style={{ background: '#0A0A0A' }} />
        <div className="h-1.5 w-full rounded" style={{ background: '#0A0A0A' }} />
        <div className="h-1.5 w-3/4 rounded" style={{ background: '#0A0A0A' }} />
      </div>
      <div className="aspect-[3/1] rounded mt-3" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
      <div className="space-y-1.5 mt-3">
        <div className="h-1.5 w-full rounded" style={{ background: '#D4D4D4' }} />
        <div className="h-1.5 w-full rounded" style={{ background: '#D4D4D4' }} />
        <div className="h-1.5 w-2/3 rounded" style={{ background: '#D4D4D4' }} />
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="f4">
    <div className="h-full flex" style={{ background: '#FFFAF0' }}>
      <div className="w-2/5 p-5 flex flex-col justify-between" style={{ background: color }}>
        <div className="text-[10px] tracking-widest" style={{ color: '#FFFFFFC0' }}>VOL. 14</div>
        <div className="font-display text-3xl leading-none italic font-light" style={{ color: '#FFFFFF' }}>Field<br />Notes.</div>
        <div className="text-[10px]" style={{ color: '#FFFFFFC0' }}>WINTER 2025</div>
      </div>
      <div className="flex-1 p-5">
        <div className="text-[10px] uppercase tracking-widest" style={{ color: '#737373' }}>CONTENTS</div>
        <div className="space-y-2 mt-3">
          {['On quiet interfaces', 'The end of the homepage', 'Designing in dialogue', 'A grammar of gestures'].map((s, i) => (
            <div key={s} className="flex justify-between text-xs">
              <span className="italic" style={{ color: '#0A0A0A' }}>{['I.', 'II.', 'III.', 'IV.'][i]} {s}</span>
              <span style={{ color: '#737373' }}>p. {12 + i * 8}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="f5">
    <div className="p-6 h-full flex flex-col justify-center text-center" style={{ background: '#FFFAF0' }}>
      <div className="text-[10px] uppercase tracking-widest" style={{ color }}>SUBSCRIBE</div>
      <div className="font-display text-3xl font-light italic mt-2 leading-tight" style={{ color: '#0A0A0A' }}>Quarterly<br />in your inbox.</div>
      <div className="h-10 rounded mt-5 flex items-center px-3 text-xs" style={{ background: '#FFFFFF', border: `1px solid #0A0A0A` }}>your@email.com</div>
      <div className="h-10 rounded mt-2 flex items-center justify-center text-xs text-white" style={{ background: '#0A0A0A' }}>Subscribe</div>
      <div className="text-[10px] mt-4" style={{ color: '#737373' }}>4 issues a year · No spam · Unsubscribe anytime</div>
    </div>
  </DesktopFrame>,
];

const AtlasScreens = ({ color, accent }: { color: string; accent: string }) => [
  <DesktopFrame key="a1">
    <div className="h-full flex" style={{ background: '#FFFFFF' }}>
      <div className="w-16 flex flex-col items-center gap-3 py-4" style={{ background: '#FAFAFA', borderRight: '1px solid #F0F0F0' }}>
        <div className="w-7 h-7 rounded-md" style={{ background: color }} />
        {[1,2,3,4,5].map(i => <div key={i} className="w-5 h-1 rounded" style={{ background: '#D4D4D4' }} />)}
      </div>
      <div className="flex-1 p-5">
        <div className="flex justify-between items-center mb-4">
          <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>My Trips</div>
          <div className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: color }}>+ New trip</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[{ n: 'Tokyo', d: 'Mar 12 — 20' }, { n: 'Lisbon', d: 'Apr 03 — 08' }, { n: 'Mexico City', d: 'May 20 — 27' }, { n: 'Reykjavik', d: 'Jun 08 — 14' }].map(t => (
            <div key={t.n} className="aspect-[16/10] rounded-md p-3 flex flex-col justify-end" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }}>
              <div className="text-sm font-bold" style={{ color: '#FFFFFF' }}>{t.n}</div>
              <div className="text-[10px]" style={{ color: '#FFFFFFC0' }}>{t.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="a2">
    <div className="p-5 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="flex justify-between items-center mb-4">
        <div>
          <div className="font-display text-xl font-bold" style={{ color: '#0A0A0A' }}>Tokyo · 8 days</div>
          <div className="text-xs" style={{ color: '#737373' }}>March 12 — 20 · 2026</div>
        </div>
        <div className="text-xs px-3 py-1.5 rounded-md" style={{ background: accent, color: '#0A0A0A' }}>Active</div>
      </div>
      <div className="space-y-2 flex-1">
        {[{ d: 'DAY 01', p: 'Senso-ji Temple', t: '9:00 AM' }, { d: 'DAY 02', p: 'Shibuya Crossing', t: '2:00 PM' }, { d: 'DAY 03', p: 'Ghibli Museum', t: '10:00 AM' }, { d: 'DAY 04', p: 'TeamLab Planets', t: '1:00 PM' }].map(item => (
          <div key={item.d} className="flex gap-3 p-2.5 rounded-md" style={{ background: '#FAFAFA' }}>
            <div className="w-1 rounded-full" style={{ background: color }} />
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wider" style={{ color: '#737373' }}>{item.d} · {item.t}</div>
              <div className="text-xs font-bold mt-0.5" style={{ color: '#0A0A0A' }}>{item.p}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="a3">
    <div className="p-5 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: '#737373' }}>SPENDING · TOKYO</div>
      <div className="font-display text-3xl font-bold" style={{ color: '#0A0A0A' }}>$2,847</div>
      <div className="text-xs mt-1" style={{ color: '#737373' }}>of $4,000 budget · 71% used</div>
      <div className="aspect-[16/7] mt-4 rounded-md relative overflow-hidden" style={{ background: '#FAFAFA' }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path d="M0,32 Q15,24 30,26 T60,18 Q75,12 100,8 L100,40 L0,40 Z" fill={color} fillOpacity="0.2" />
          <path d="M0,32 Q15,24 30,26 T60,18 Q75,12 100,8" stroke={color} strokeWidth="1.5" fill="none" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-2 mt-4">
        {[{ l: 'Food', v: '$842' }, { l: 'Stay', v: '$1,200' }, { l: 'Tours', v: '$805' }].map(s => (
          <div key={s.l} className="rounded-md p-2.5" style={{ background: '#FAFAFA' }}>
            <div className="text-[10px]" style={{ color: '#737373' }}>{s.l}</div>
            <div className="text-sm font-bold mt-0.5" style={{ color: '#0A0A0A' }}>{s.v}</div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="a4">
    <div className="h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="aspect-[16/9] relative" style={{ background: `linear-gradient(180deg, ${accent} 0%, ${color} 60%, #0A0A0A 100%)` }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60">
          <circle cx="30" cy="35" r="2.5" fill="#FFFFFF" />
          <circle cx="60" cy="25" r="2.5" fill="#FFFFFF" />
          <circle cx="75" cy="40" r="2.5" fill="#FFFFFF" />
          <path d="M30,35 Q45,15 60,25 T75,40" stroke="#FFFFFF" strokeWidth="1" fill="none" strokeDasharray="2 2" />
        </svg>
        <div className="absolute top-3 left-3 text-[10px] font-bold tracking-widest" style={{ color: '#FFFFFFC0' }}>MAP VIEW · TOKYO</div>
      </div>
      <div className="p-5 flex-1">
        <div className="text-sm font-bold" style={{ color: '#0A0A0A' }}>3 stops on this route</div>
        <div className="space-y-1.5 mt-3">
          {['Senso-ji Temple', 'Tokyo Skytree', 'Akihabara Electric Town'].map(s => (
            <div key={s} className="flex items-center gap-2 text-xs"><MapPin size={12} style={{ color }} /><span style={{ color: '#0A0A0A' }}>{s}</span></div>
          ))}
        </div>
      </div>
    </div>
  </DesktopFrame>,
  <DesktopFrame key="a5">
    <div className="p-5 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color }}>DISCOVER</div>
      <div className="font-display text-2xl font-medium leading-tight" style={{ color: '#0A0A0A' }}>Trips by people<br />you trust.</div>
      <div className="grid grid-cols-2 gap-3 mt-4 flex-1">
        {[{ n: 'Sarah · Lisbon', d: '5 days · €890' }, { n: 'Marco · Bali', d: '12 days · €1,840' }, { n: 'Iris · Patagonia', d: '8 days · €2,100' }, { n: 'Theo · Iceland', d: '6 days · €1,420' }].map(t => (
          <div key={t.n} className="rounded-md p-3 flex flex-col justify-end aspect-[16/10]" style={{ background: `linear-gradient(135deg, ${accent}, ${color})` }}>
            <div className="text-xs font-bold" style={{ color: '#FFFFFF' }}>{t.n}</div>
            <div className="text-[10px]" style={{ color: '#FFFFFFC0' }}>{t.d}</div>
          </div>
        ))}
      </div>
    </div>
  </DesktopFrame>,
];

const LumenScreens = ({ color, accent }: { color: string; accent: string }) => [
  <MobileFrame key="l1">
    <div className="p-3 h-full flex flex-col gap-3" style={{ background: '#0A0A0A' }}>
      <div className="flex justify-between items-center">
        <div className="font-display text-base font-bold" style={{ color: '#FFFFFF' }}>Lumen</div>
        <div className="w-7 h-7 rounded-full" style={{ background: color }} />
      </div>
      <div className="mt-2">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: '#FFFFFF80' }}>Total Balance</div>
        <div className="font-display text-2xl font-medium mt-1" style={{ color: '#FFFFFF' }}>€12,847.50</div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-1">
        <div className="h-9 rounded-md flex items-center justify-center text-xs text-white" style={{ background: color }}>Send</div>
        <div className="h-9 rounded-md flex items-center justify-center text-xs" style={{ background: '#FFFFFF15', color: '#FFFFFF' }}>Add</div>
      </div>
      <div className="text-[9px] uppercase tracking-widest mt-1" style={{ color: '#FFFFFF80' }}>Recent Transactions</div>
      <div className="space-y-2">
        {[{ l: 'Spotify', a: '-€9.99', s: 'Yesterday' }, { l: 'Carrefour', a: '-€42.30', s: 'Mar 18' }, { l: 'Salary · ACME', a: '+€3,200', s: 'Mar 15' }, { l: 'Uber Eats', a: '-€12.40', s: 'Mar 14' }].map(t => (
          <div key={t.l} className="flex justify-between items-center">
            <div>
              <div className="text-xs" style={{ color: '#FFFFFF' }}>{t.l}</div>
              <div className="text-[9px]" style={{ color: '#FFFFFF60' }}>{t.s}</div>
            </div>
            <div className="text-xs font-bold" style={{ color: t.a.startsWith('+') ? accent : '#FFFFFFB0' }}>{t.a}</div>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="l2">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FAFAFA' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>SEND TO</div>
      <div className="h-9 rounded-md flex items-center px-2 gap-2" style={{ background: '#FFFFFF', border: '1px solid #E5E5E5' }}>
        <Search size={12} style={{ color: '#737373' }} />
        <div className="text-[10px]" style={{ color: '#737373' }}>Search contacts</div>
      </div>
      <div className="text-[9px] uppercase tracking-widest mt-2" style={{ color: '#737373' }}>RECENT</div>
      <div className="space-y-1.5">
        {['Sarah Lindqvist', 'Marco Pellegrini', 'Theo Reyes', 'Iris Watanabe', 'David Chen'].map((n, i) => (
          <div key={n} className="flex items-center gap-2 p-1.5 rounded" style={{ background: i === 0 ? '#FFFFFF' : 'transparent' }}>
            <div className="w-7 h-7 rounded-full" style={{ background: i % 2 === 0 ? color : accent }} />
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{n}</div>
              <div className="text-[8px]" style={{ color: '#737373' }}>@{n.toLowerCase().split(' ')[0]}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto h-10 rounded-md flex items-center justify-center text-xs text-white" style={{ background: color }}>Continue →</div>
    </div>
  </MobileFrame>,
  <MobileFrame key="l3">
    <div className="p-3 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>SPENDING · MARCH</div>
      <div className="font-display text-xl font-bold mt-1" style={{ color: '#0A0A0A' }}>€2,140</div>
      <div className="aspect-square rounded-full relative my-3 mx-auto" style={{ width: '70%', background: `conic-gradient(${color} 0% 35%, ${accent} 35% 60%, #1A1A1A 60% 80%, #E5E5E5 80% 100%)` }}>
        <div className="absolute inset-3 rounded-full flex flex-col items-center justify-center" style={{ background: '#FFFFFF' }}>
          <div className="text-[9px]" style={{ color: '#737373' }}>53%</div>
          <div className="text-sm font-bold" style={{ color: '#0A0A0A' }}>used</div>
        </div>
      </div>
      <div className="space-y-1.5 mt-auto">
        {[{ c: color, l: 'Food', v: '€840' }, { c: accent, l: 'Travel', v: '€520' }, { c: '#1A1A1A', l: 'Bills', v: '€480' }, { c: '#E5E5E5', l: 'Other', v: '€300' }].map(s => (
          <div key={s.l} className="flex items-center gap-2 text-[10px]">
            <div className="w-2 h-2 rounded-full" style={{ background: s.c }} />
            <span style={{ color: '#0A0A0A' }}>{s.l}</span>
            <span className="ml-auto font-bold" style={{ color: '#737373' }}>{s.v}</span>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="l4">
    <div className="p-3 h-full flex flex-col" style={{ background: '#FAFAFA' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>YOUR CARDS</div>
      <div className="aspect-[16/10] rounded-lg mt-2 p-3 flex flex-col justify-between" style={{ background: `linear-gradient(135deg, #0A0A0A, ${color})` }}>
        <div className="flex justify-between">
          <div className="text-[10px] font-bold" style={{ color: '#FFFFFF' }}>LUMEN</div>
          <div className="text-[10px]" style={{ color: '#FFFFFFA0' }}>VISA</div>
        </div>
        <div>
          <div className="text-[10px] tracking-widest" style={{ color: '#FFFFFF' }}>•••• •••• •••• 4521</div>
          <div className="flex justify-between mt-1">
            <div className="text-[8px]" style={{ color: '#FFFFFFA0' }}>SARAH L.</div>
            <div className="text-[8px]" style={{ color: '#FFFFFFA0' }}>12/27</div>
          </div>
        </div>
      </div>
      <div className="text-[9px] uppercase tracking-widest mt-3" style={{ color: '#737373' }}>QUICK ACTIONS</div>
      <div className="grid grid-cols-2 gap-1.5 mt-2">
        {['❄️ Freeze', '⚙️ Limits', '🔐 PIN', '🔄 Replace'].map(a => (
          <div key={a} className="h-8 rounded flex items-center justify-center text-[10px]" style={{ background: '#FFFFFF', color: '#0A0A0A' }}>{a}</div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="l5">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>SAVING GOALS</div>
      {[{ n: 'New laptop', p: 0.7, t: '€1,400 / €2,000' }, { n: 'Tokyo trip', p: 0.4, t: '€800 / €2,000' }, { n: 'Emergency fund', p: 0.85, t: '€4,250 / €5,000' }].map(g => (
        <div key={g.n} className="rounded-md p-2.5" style={{ background: '#FAFAFA' }}>
          <div className="flex justify-between text-[10px] mb-1.5">
            <span className="font-bold" style={{ color: '#0A0A0A' }}>{g.n}</span>
            <span style={{ color: '#737373' }}>{Math.round(g.p * 100)}%</span>
          </div>
          <div className="h-1.5 rounded-full" style={{ background: '#E5E5E5' }}>
            <div className="h-full rounded-full" style={{ width: `${g.p * 100}%`, background: color }} />
          </div>
          <div className="text-[9px] mt-1" style={{ color: '#737373' }}>{g.t}</div>
        </div>
      ))}
      <div className="mt-auto h-9 rounded-md flex items-center justify-center text-xs text-white" style={{ background: color }}>+ New goal</div>
    </div>
  </MobileFrame>,
];

const NocturneScreens = ({ color, accent }: { color: string; accent: string }) => [
  <MobileFrame key="n1">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: color }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#FFFFFFB0' }}>GOOD EVENING</div>
      <div className="font-display text-base font-medium" style={{ color: '#FFFFFF' }}>Late night picks</div>
      <div className="grid grid-cols-2 gap-2 mt-1">
        {[`linear-gradient(135deg, ${accent}, ${color})`, `linear-gradient(135deg, #EC4899, ${color})`, `linear-gradient(135deg, ${color}, #1E40AF)`, `linear-gradient(135deg, #F472B6, ${accent})`].map((bg, i) => (
          <div key={i} className="aspect-square rounded-md" style={{ background: bg }} />
        ))}
      </div>
      <div className="text-[9px] uppercase tracking-widest mt-2" style={{ color: '#FFFFFFB0' }}>RECENTLY PLAYED</div>
      <div className="space-y-1.5">
        {[{ a: 'M83', t: 'Hurry Up, We\'re Dreaming' }, { a: 'Phoebe Bridgers', t: 'Punisher' }, { a: 'Rosalía', t: 'MOTOMAMI' }].map(t => (
          <div key={t.t} className="flex items-center gap-2">
            <div className="w-7 h-7 rounded" style={{ background: `linear-gradient(135deg, ${accent}, ${color})` }} />
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#FFFFFF' }}>{t.t}</div>
              <div className="text-[9px]" style={{ color: '#FFFFFFB0' }}>{t.a}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="n2">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: color, color: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#FFFFFFB0' }}>NOW PLAYING</div>
      <div className="aspect-square rounded-md mt-1" style={{ background: `linear-gradient(135deg, ${accent}, ${color})` }} />
      <div>
        <div className="font-display text-base font-medium">Midnight City</div>
        <div className="text-[10px]" style={{ color: '#FFFFFFB0' }}>M83 · Hurry Up, We&apos;re Dreaming</div>
      </div>
      <div className="h-1 rounded-full" style={{ background: '#FFFFFF40' }}>
        <div className="h-full w-1/2 rounded-full" style={{ background: '#FFFFFF' }} />
      </div>
      <div className="flex justify-between text-[9px]" style={{ color: '#FFFFFFB0' }}>
        <span>2:14</span><span>4:33</span>
      </div>
      <div className="flex justify-around items-center mt-auto">
        <div className="w-3 h-3 rounded-full" style={{ background: '#FFFFFF60' }} />
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#FFFFFF' }}>
          <Play size={18} fill="#0A0A0A" style={{ color: '#0A0A0A' }} />
        </div>
        <div className="w-3 h-3 rounded-full" style={{ background: '#FFFFFF60' }} />
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="n3">
    <div className="p-3 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color }}>SEARCH</div>
      <div className="h-9 rounded-md flex items-center px-2 gap-2 mt-1" style={{ background: '#FAFAFA' }}>
        <Search size={12} style={{ color: '#737373' }} />
        <div className="text-[10px]" style={{ color: '#737373' }}>Songs, artists, moods</div>
      </div>
      <div className="text-[9px] uppercase tracking-widest mt-3" style={{ color: '#737373' }}>BROWSE BY MOOD</div>
      <div className="grid grid-cols-2 gap-1.5 mt-2 flex-1">
        {[{ l: 'Late Night', c: color }, { l: 'Focus', c: '#1E40AF' }, { l: 'Workout', c: '#EC4899' }, { l: 'Calm', c: accent }, { l: 'Drive', c: '#F59E0B' }, { l: 'Sleep', c: '#0A0A0A' }].map(m => (
          <div key={m.l} className="aspect-[3/2] rounded-md p-2 flex items-end" style={{ background: m.c }}>
            <div className="text-xs font-bold" style={{ color: '#FFFFFF' }}>{m.l}</div>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="n4">
    <div className="p-3 h-full flex flex-col" style={{ background: '#FFFFFF' }}>
      <div className="aspect-square rounded-md" style={{ background: `linear-gradient(135deg, ${color}, ${accent})` }} />
      <div className="font-display text-base font-medium mt-2" style={{ color: '#0A0A0A' }}>Hurry Up</div>
      <div className="text-[10px]" style={{ color: '#737373' }}>M83 · 2011 · 22 songs</div>
      <div className="space-y-1 mt-3 flex-1">
        {[{ n: '1. Intro', d: '1:09' }, { n: '2. Midnight City', d: '4:33' }, { n: '3. Reunion', d: '3:36' }, { n: '4. Where the Boats Go', d: '2:48' }, { n: '5. Wait', d: '5:38' }].map(t => (
          <div key={t.n} className="flex justify-between text-[10px] py-1">
            <span style={{ color: '#0A0A0A' }}>{t.n}</span>
            <span style={{ color: '#737373' }}>{t.d}</span>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="n5">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>YOUR LIBRARY</div>
      <div className="flex gap-1.5 mt-1">
        <div className="text-[9px] px-2 py-1 rounded-full text-white" style={{ background: color }}>Playlists</div>
        <div className="text-[9px] px-2 py-1 rounded-full" style={{ background: '#F0F0F0', color: '#0A0A0A' }}>Albums</div>
        <div className="text-[9px] px-2 py-1 rounded-full" style={{ background: '#F0F0F0', color: '#0A0A0A' }}>Artists</div>
      </div>
      <div className="space-y-2 mt-2 flex-1">
        {[{ n: 'Late Night Drive', s: '47 songs', c: color }, { n: 'Focus Flow', s: '32 songs', c: '#1E40AF' }, { n: 'Sunday Coffee', s: '28 songs', c: '#F59E0B' }, { n: 'Rainy Day', s: '54 songs', c: accent }].map(p => (
          <div key={p.n} className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-md" style={{ background: p.c }} />
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{p.n}</div>
              <div className="text-[9px]" style={{ color: '#737373' }}>Playlist · {p.s}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
];

const VerbaScreens = ({ color, accent }: { color: string; accent: string }) => [
  <MobileFrame key="v1">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FFFFFF' }}>
      <div className="flex justify-between items-center">
        <div>
          <div className="text-[9px]" style={{ color: '#737373' }}>BUONGIORNO,</div>
          <div className="font-display text-base font-bold" style={{ color: '#0A0A0A' }}>Maria 👋</div>
        </div>
        <div className="text-[10px] px-2 py-1 rounded-full" style={{ background: color, color: '#FFFFFF' }}>🔥 7 day streak</div>
      </div>
      <div className="rounded-md p-3" style={{ background: color }}>
        <div className="text-[9px]" style={{ color: '#FFFFFFB0' }}>TODAY&apos;S GOAL</div>
        <div className="font-display text-base font-bold mt-1" style={{ color: '#FFFFFF' }}>15 minutes</div>
        <div className="h-1.5 rounded-full mt-2" style={{ background: '#FFFFFF40' }}>
          <div className="h-full w-2/3 rounded-full" style={{ background: '#FFFFFF' }} />
        </div>
        <div className="text-[9px] mt-1" style={{ color: '#FFFFFFB0' }}>10 / 15 min</div>
      </div>
      <div className="text-[9px] uppercase tracking-widest mt-1" style={{ color: '#737373' }}>CONTINUE LEARNING</div>
      <div className="space-y-1.5">
        {[{ u: 'Unit 3', t: 'Greetings', l: false }, { u: 'Unit 4', t: 'At the market', l: true }, { u: 'Unit 5', t: 'Past tense', l: true }].map((u, i) => (
          <div key={u.u} className="flex items-center gap-2 p-2 rounded-md" style={{ background: !u.l ? '#FAFAFA' : 'transparent' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs text-white" style={{ background: !u.l ? color : '#D4D4D4' }}>
              {!u.l ? '▶' : '🔒'}
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-bold" style={{ color: '#0A0A0A' }}>{u.u} · {u.t}</div>
              <div className="text-[9px]" style={{ color: '#737373' }}>{!u.l ? '4 / 8 lessons' : 'Locked'}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="v2">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FFFFFF' }}>
      <div className="flex justify-between items-center">
        <div className="text-[9px]" style={{ color: '#737373' }}>UNIT 3 · 4/8</div>
        <div className="h-1.5 flex-1 mx-2 rounded-full" style={{ background: '#E5E5E5' }}>
          <div className="h-full w-1/2 rounded-full" style={{ background: color }} />
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="text-[9px] uppercase tracking-widest" style={{ color }}>TRANSLATE TO ENGLISH</div>
        <div className="font-display text-3xl font-medium mt-3 leading-none" style={{ color: '#0A0A0A' }}>Buongiorno</div>
        <div className="text-[10px] mt-3" style={{ color: '#737373' }}>🔊 Tap to hear pronunciation</div>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {['Hello', 'Good day', 'Goodbye', 'Thanks'].map((a, i) => (
          <div key={a} className="h-10 rounded-md flex items-center justify-center text-xs" style={{ background: i === 1 ? color : '#FAFAFA', color: i === 1 ? '#FFFFFF' : '#0A0A0A' }}>{a}</div>
        ))}
      </div>
    </div>
  </MobileFrame>,
  <MobileFrame key="v3">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: color, color: '#FFFFFF' }}>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="text-[9px] uppercase tracking-widest" style={{ color: '#FFFFFFB0' }}>WELL DONE!</div>
        <div className="font-display text-5xl font-medium leading-none mt-2">+15</div>
        <div className="text-[10px] mt-2">XP earned</div>
      </div>
      <div className="space-y-1.5 rounded-md p-2.5" style={{ background: '#FFFFFF20' }}>
        {[{ l: 'Accuracy', v: '92%' }, { l: 'Time', v: '8:42' }, { l: 'Streak', v: '7 days' }].map(s => (
          <div key={s.l} className="flex justify-between text-[10px]">
            <span style={{ color: '#FFFFFFB0' }}>{s.l}</span>
            <span className="font-bold">{s.v}</span>
          </div>
        ))}
      </div>
      <div className="h-10 rounded-md flex items-center justify-center text-xs font-bold" style={{ background: '#FFFFFF', color }}>Continue →</div>
    </div>
  </MobileFrame>,
  <MobileFrame key="v4">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>YOUR LANGUAGES</div>
      <div className="space-y-1.5">
        {[{ f: '🇮🇹', n: 'Italian', l: 'B1 · Active' }, { f: '🇫🇷', n: 'French', l: 'A2 · Paused' }, { f: '🇪🇸', n: 'Spanish', l: 'A1 · New' }, { f: '🇩🇪', n: 'German', l: 'A1 · New' }].map((l, i) => (
          <div key={l.n} className="flex items-center gap-2 p-2 rounded-md" style={{ background: i === 0 ? color : '#FAFAFA', color: i === 0 ? '#FFFFFF' : '#0A0A0A' }}>
            <div className="text-base">{l.f}</div>
            <div className="flex-1">
              <div className="text-[10px] font-bold">{l.n}</div>
              <div className="text-[9px]" style={{ opacity: 0.7 }}>{l.l}</div>
            </div>
            <div className="text-[10px]" style={{ opacity: 0.5 }}>{i === 0 ? '→' : '⋯'}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto h-9 rounded-md flex items-center justify-center text-xs" style={{ background: '#0A0A0A', color: '#FFFFFF' }}>+ Add a language</div>
    </div>
  </MobileFrame>,
  <MobileFrame key="v5">
    <div className="p-3 h-full flex flex-col gap-2" style={{ background: '#FFFFFF' }}>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>YOUR PROGRESS</div>
      <div className="rounded-md p-3" style={{ background: '#FAFAFA' }}>
        <div className="text-[9px]" style={{ color: '#737373' }}>WORDS LEARNED</div>
        <div className="font-display text-2xl font-bold" style={{ color }}>1,247</div>
        <div className="aspect-[16/6] mt-2 rounded relative overflow-hidden" style={{ background: '#FFFFFF' }}>
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
            <path d="M0,25 Q15,18 30,20 T60,12 Q75,5 100,3 L100,30 L0,30 Z" fill={color} fillOpacity="0.3" />
            <path d="M0,25 Q15,18 30,20 T60,12 Q75,5 100,3" stroke={color} strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      </div>
      <div className="text-[9px] uppercase tracking-widest" style={{ color: '#737373' }}>ACHIEVEMENTS</div>
      <div className="grid grid-cols-4 gap-1.5">
        {['🔥', '⭐', '📚', '🏆', '💎', '🎯', '🌟', '🎓'].map((e, i) => (
          <div key={i} className="aspect-square rounded-md flex items-center justify-center text-base" style={{ background: i < 4 ? color : '#F0F0F0', opacity: i < 4 ? 1 : 0.5 }}>{e}</div>
        ))}
      </div>
    </div>
  </MobileFrame>,
];

// =================== PROJECT PANEL ===================

function ProjectPanel({ screens, type, color }: { screens: React.ReactElement[]; type: 'mobile' | 'desktop'; color: string }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = screens.length;

  // Panel height accommodates large screens with breathing room
  const panelHeight = type === 'mobile' ? 580 : 420;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx(p => (p + 1) % total), 2500);
    return () => clearInterval(id);
  }, [paused, total]);

  const stop = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); };
  const prev = (e: React.MouseEvent) => { stop(e); setIdx(p => (p - 1 + total) % total); };
  const next = (e: React.MouseEvent) => { stop(e); setIdx(p => (p + 1) % total); };
  const goTo = (i: number) => (e: React.MouseEvent) => { stop(e); setIdx(i); };

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Panel container - bordered, contains everything */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{
          height: `${panelHeight}px`,
          background: 'rgba(0, 0, 0, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Each screen rendered as absolute layer with crossfade */}
        {screens.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 flex items-center justify-center p-8 transition-opacity duration-700 ease-in-out"
            style={{
              opacity: i === idx ? 1 : 0,
              pointerEvents: i === idx ? 'auto' : 'none',
            }}
          >
            <div className="screen-frame">
              {s}
            </div>
          </div>
        ))}

        {/* Arrow buttons */}
        <button onClick={prev} className="panel-arrow panel-arrow-left" aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} className="panel-arrow panel-arrow-right" aria-label="Next">
          <ChevronRight size={20} />
        </button>

        {/* Counter */}
        <div className="absolute top-5 right-5 px-3 py-1.5 rounded-full font-mono text-xs z-30" style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', color: '#FFFFFF' }}>
          {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>

      {/* Dots BELOW the panel */}
      <div className="flex justify-center gap-2 mt-6">
        {screens.map((_, i) => (
          <button
            key={i}
            onClick={goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? 'w-10' : 'w-4 hover:w-6'}`}
            style={{ background: i === idx ? '#FFFFFF' : 'rgba(255,255,255,0.4)' }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// =================== MAIN ===================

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
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(p => new Set([...p, id])); io.disconnect(); } },
      { threshold: 0.1 }
    );
    io.observe(el);
  }, []);

  const projects = [
    { n: '01', year: '2025', title: 'Lumen', client: 'Mobile Banking', desc: 'A complete redesign for a Series B fintech', color: '#1D4ED8', accent: '#93C5FD', screens: LumenScreens, type: 'mobile', featured: true },
    { n: '02', year: '2024', title: 'Hawa Studio', client: 'Creative Agency', desc: 'Brand identity & website for an independent studio', color: '#DC2626', accent: '#FCA5A5', screens: HawaScreens, type: 'desktop' },
    { n: '03', year: '2024', title: 'Olea', client: 'E-commerce', desc: 'A marketplace for Mediterranean producers', color: '#65A30D', accent: '#BEF264', screens: OleaScreens, type: 'desktop' },
    { n: '04', year: '2023', title: 'Field Notes', client: 'Editorial', desc: 'A reading experience for long-form thought', color: '#D97706', accent: '#FCD34D', screens: FieldNotesScreens, type: 'desktop' },
    { n: '05', year: '2023', title: 'Nocturne', client: 'Music Streaming', desc: 'Late-night listening, reimagined', color: '#7C3AED', accent: '#C4B5FD', screens: NocturneScreens, type: 'mobile' },
    { n: '06', year: '2023', title: 'Atlas', client: 'Travel SaaS', desc: 'Itineraries that actually work', color: '#0D9488', accent: '#5EEAD4', screens: AtlasScreens, type: 'desktop' },
    { n: '07', year: '2022', title: 'Verba', client: 'Language Learning', desc: 'Daily practice, designed to feel light', color: '#BE123C', accent: '#FECDD3', screens: VerbaScreens, type: 'mobile' },
  ];

  const capabilities = [
    { n: '01', title: 'Product Design', list: ['UX research & strategy', 'Information architecture', 'Interaction design', 'Design systems'] },
    { n: '02', title: 'Brand & Identity', list: ['Visual identity', 'Logo & wordmark', 'Brand guidelines', 'Art direction'] },
    { n: '03', title: 'Front-end', list: ['Next.js & React', 'TypeScript', 'Design tokens', 'Component libraries'] },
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

        @keyframes pulse-dot { 0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); } 50% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); } }
        .pulse-dot { animation: pulse-dot 2.2s ease-in-out infinite; }

        @keyframes marquee-x { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { animation: marquee-x 40s linear infinite; }

        .reveal { opacity: 0; transform: translateY(32px); transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1); }
        .reveal.visible { opacity: 1; transform: translateY(0); }

        .link-arrow { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .link-group:hover .link-arrow { transform: translate(4px, -4px); }

        .underline-grow {
          background-image: linear-gradient(currentColor, currentColor);
          background-size: 0% 1.5px;
          background-repeat: no-repeat;
          background-position: 0 100%;
          transition: background-size 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .underline-grow:hover { background-size: 100% 1.5px; }

        /* Screen scales when hovering inside the panel */
        .screen-frame {
          transform-origin: center center;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .screen-frame:hover { transform: scale(1.05); }

        .panel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.4s, background 0.3s, color 0.3s, transform 0.3s;
          z-index: 30;
        }
        .panel-arrow-left { left: 20px; }
        .panel-arrow-right { right: 20px; }
        .project-tile:hover .panel-arrow,
        .featured-tile:hover .panel-arrow { opacity: 1; }
        .panel-arrow:hover {
          background: #FFFFFF;
          color: #0A0A0A;
          transform: translateY(-50%) scale(1.1);
        }

        .project-tile { transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
        .project-tile:hover { transform: translateY(-4px); }
        .project-tile .arrow-circle { transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .project-tile:hover .arrow-circle {
          background: #0A0A0A !important;
          color: #FAFAF6 !important;
          transform: rotate(45deg);
        }
        .featured-tile { transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
        .featured-tile:hover { transform: translateY(-2px); }

        .global-noise::before {
          content: '';
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.04;
          mix-blend-mode: multiply;
          z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
      `}</style>

      <div className="font-body global-noise relative min-h-screen overflow-x-hidden" style={{ background: '#FAFAF6', color: '#0A0A0A' }}>

        {/* NAV */}
        <nav className="sticky top-0 z-40 backdrop-blur-md border-b" style={{ borderColor: 'rgba(10,10,10,0.06)', background: 'rgba(250,250,246,0.85)' }}>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="font-display text-base font-semibold">Value</div>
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

        {/* HERO */}
        <section className="relative px-6 lg:px-12 pt-16 lg:pt-24 pb-20 lg:pb-28">
          <div className="max-w-[1400px] mx-auto">
            <div className="grid lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-9">
                <div className="rise font-mono text-xs uppercase tracking-wider mb-8" style={{ color: '#737373' }}>
                  ◆ Independent Designer · Tunis · {time}
                </div>
                <h1 className="font-display font-medium leading-[0.92]" style={{ fontSize: 'clamp(2.5rem, 8vw, 8rem)' }}>
                  <div>
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.1s' }}>Designing</span></span>{' '}
                    <span className="word-wrap"><span className="word italic" style={{ animationDelay: '0.2s', fontWeight: 300 }}>brands</span></span>
                  </div>
                  <div>
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.3s' }}>and</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.4s' }}>products</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.5s' }}>that</span></span>
                  </div>
                  <div>
                    <span className="word-wrap"><span className="word italic" style={{ animationDelay: '0.6s', fontWeight: 300 }}>look</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.7s' }}>good</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '0.8s' }}>and</span></span>{' '}
                    <span className="word-wrap"><span className="word italic" style={{ animationDelay: '0.9s', fontWeight: 300 }}>work</span></span>{' '}
                    <span className="word-wrap"><span className="word" style={{ animationDelay: '1.0s' }}>well.</span></span>
                  </div>
                </h1>
              </div>
              <div className="rise lg:col-span-3 space-y-4" style={{ animationDelay: '1.2s' }}>
                <p className="text-base leading-relaxed" style={{ color: '#404040' }}>
                  I build interfaces end-to-end — from Figma file to production code. Currently focused on fintech, editorial, and tools.
                </p>
                <a href="#work" className="link-group inline-flex items-center gap-1.5 text-sm font-medium pb-1 border-b border-current">
                  Selected work below<ArrowRight size={14} className="link-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <section className="relative py-6 border-y overflow-hidden" style={{ borderColor: 'rgba(10,10,10,0.08)' }}>
          <div className="flex whitespace-nowrap marquee-track">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center shrink-0 gap-10 px-5 font-mono text-xs uppercase tracking-wider" style={{ color: '#737373' }}>
                {['Branding', 'Product Design', 'Front-end Engineering', 'Design Systems', 'Webflow', 'Motion', 'Typography', 'Art Direction', 'UX Research', 'Prototyping'].map(s => (
                  <span key={s} className="flex items-center gap-10">{s}<span style={{ color: '#0A0A0A' }}>✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="relative px-6 lg:px-12 py-20 lg:py-28" ref={el => observe(el, 'work-header')}>
          <div className="max-w-[1400px] mx-auto">
            <div className={`reveal ${revealed.has('work-header') ? 'visible' : ''} flex items-end justify-between mb-12`}>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider mb-3" style={{ color: '#737373' }}>◆ Selected Work · 2022–2025</div>
                <h2 className="font-display text-3xl lg:text-5xl font-medium leading-tight">
                  Designs that <span className="italic font-light">ship</span>.
                </h2>
              </div>
              <a href="#" className="link-group hidden md:inline-flex items-center gap-1.5 text-sm font-medium pb-1 border-b border-current">
                Full archive <ArrowRight size={14} className="link-arrow" />
              </a>
            </div>

            <div className="space-y-8 lg:space-y-10">
              {projects.map((p, idx) => {
                const screensList = p.screens({ color: p.color, accent: p.accent });
                const isFeatured = p.featured;
                return (
                  <div key={p.n}
                    ref={el => observe(el, `proj-${idx}`)}
                    className={`reveal ${revealed.has(`proj-${idx}`) ? 'visible' : ''} ${isFeatured ? 'featured-tile' : 'project-tile'} group rounded-3xl overflow-hidden flex flex-col relative`}
                    style={{ background: p.color, color: '#FFFFFF', transitionDelay: `${idx * 0.06}s` }}>

                    {/* Header */}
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

                    {/* Panel */}
                    <div className="flex-1 px-8 lg:px-12 pb-10 lg:pb-12 flex items-center justify-center">
                      <div className="w-full" style={{ maxWidth: p.type === 'mobile' ? '700px' : '900px' }}>
                        <ProjectPanel screens={screensList} type={p.type} color={p.color} />
                      </div>
                    </div>
                  </div>
                );
              })}

              <a href="#"
                ref={el => observe(el, 'proj-more')}
                className={`reveal ${revealed.has('proj-more') ? 'visible' : ''} project-tile group block rounded-3xl overflow-hidden border-2 border-dashed relative`}
                style={{ borderColor: 'rgba(10,10,10,0.15)', minHeight: '160px', transitionDelay: '0.5s' }}>
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  <Plus size={20} />
                  <span className="font-display text-xl lg:text-2xl font-medium">View 24 more projects in the archive</span>
                  <ArrowRight size={20} className="link-arrow" />
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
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
                <div key={c.n}
                  ref={el => observe(el, `cap-${i}`)}
                  className={`reveal ${revealed.has(`cap-${i}`) ? 'visible' : ''} p-7 lg:p-9 group transition-colors duration-500 hover:bg-black hover:text-white`}
                  style={{ background: '#FAFAF6', transitionDelay: `${i * 0.1}s`, minHeight: '320px' }}>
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

        {/* CONTACT */}
        <section id="contact" className="relative px-6 lg:px-12 py-24 lg:py-40" style={{ background: '#0A0A0A', color: '#FAFAF6' }}>
          <div className="relative max-w-[1400px] mx-auto" ref={el => observe(el, 'contact')}>
            <div className={`reveal ${revealed.has('contact') ? 'visible' : ''}`}>
              <div className="font-mono text-xs uppercase tracking-wider mb-8 opacity-70">◆ Available for projects · 2026</div>
              <h2 className="font-display font-medium leading-[0.92] mb-14" style={{ fontSize: 'clamp(3rem, 12vw, 12rem)' }}>
                Let&apos;s make<br /><span className="italic font-light">something good.</span>
              </h2>
              <div className="flex flex-wrap gap-4 mb-16">
                <a href="mailto:hello@value.design" className="link-group inline-flex items-center gap-3 px-7 py-4 rounded-full transition-all hover:gap-4" style={{ background: '#FAFAF6', color: '#0A0A0A' }}>
                  <Mail size={18} /><span className="font-display text-base font-medium">hello@value.design</span><ArrowUpRight size={18} className="link-arrow" />
                </a>
                <a href="#" className="inline-flex items-center gap-3 px-7 py-4 rounded-full border transition-colors hover:bg-white/5" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                  <span className="font-display text-base font-medium">Schedule a call</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="relative px-6 lg:px-12 py-8" style={{ background: '#0A0A0A', color: '#FAFAF6', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center font-mono text-[10px] uppercase tracking-wider opacity-60">
            <span>© 2026 Value · All rights reserved</span>
            <span>Designed in Figma · Built in Next.js</span>
            <span>Made in Tunis 🇹🇳</span>
          </div>
        </footer>
      </div>
    </>
  );
}
