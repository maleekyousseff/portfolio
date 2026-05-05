# Value · Portfolio

Modern portfolio with **big, readable design panels** — one screen at a time, large enough to actually see.

Built with Next.js 15, TypeScript, Tailwind CSS, lucide-react.

---

## Quick start

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
git remote add origin https://github.com/YOUR_USERNAME/value-portfolio.git
git push -u origin main
```

Then [vercel.com](https://vercel.com) → New Project → import → Deploy.

---

## How the panels work

- **One screen at a time, full-size**: desktop screens up to 580px wide, mobile up to 260px wide
- **Crossfade transition** between screens (0.7s smooth)
- **Auto-advance** every 2.5s, pauses on hover
- **Counter** in top-right shows position (01/05, 02/05, etc.)
- **Arrow buttons** appear on tile hover for manual navigation
- **Dot indicators** below the panel — click to jump to any screen
- **Subtle hover scale** (1.05x) on the screen itself

## Tweak

`app/page.tsx` — `panelHeight`:
```tsx
const panelHeight = type === 'mobile' ? 580 : 420;
//                                       ^^^   ^^^
//                                  Make these bigger/smaller
```

Frame sizes in `DesktopFrame` and `MobileFrame`:
```tsx
className="w-full max-w-[580px] aspect-[16/10]"  // Desktop
className="w-[260px] aspect-[9/19]"               // Mobile
```

Increase `max-w-[580px]` and `w-[260px]` for even larger frames.

## Customize content

Search-replace in `app/page.tsx`:
- `Value` → your name
- `hello@value.design` → your email
- `Tunis` / `Africa/Tunis` → your city / timezone

Replace screens in each project's `Screens` function with your real designs (or `<Image src="/screens/foo.png" />` when you have screenshots).

## License

Yours.
