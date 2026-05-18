# Premium Design Systems Reference (Refero Styles Curation)

This document contains a highly curated, premium set of design system tokens, typography scales, components, and guidelines extracted from top modern products on [styles.refero.design](https://styles.refero.design/). 

These styles have been fully annexed into the agent's memory to guide the creation of extremely beautiful, state-of-the-art user interfaces for **Licenças360**.

---

## Table of Contents
1. [Linear — Midnight Command Center (Dark)](#1-linear--midnight-command-center-dark)
2. [Supabase — Midnight Terminal Interface (Dark)](#2-supabase--midnight-terminal-interface-dark)
3. [ElevenLabs — Architect's Warm Vellum (Light)](#3-elevenlabs--architects-warm-vellum-light)
4. [How to Apply These Styles in Tailwind CSS v4](#4-how-to-apply-these-styles-in-tailwind-css-v4)

---

## 1. Linear — Midnight Command Center (Dark)

> **Vibe:** A sophisticated, highly focused dark mode that feels like a high-tech control room or a high-end dashboard. Layered charcoal and graphite surfaces are accented by a single high-energy vivid lime green for primary actions.

### 🎨 Color Palette (Tokens)
| Name | Hex Code | Semantic Role |
| :--- | :--- | :--- |
| **Pitch Black** | `#08090a` | Primary page canvas, deepest surface level. |
| **Graphite** | `#0f1011` | Primary cards, general content panels. |
| **Deep Slate** | `#161718` | Elevated card surfaces, context menus, focused containers. |
| **Charcoal Grey** | `#23252a` | Universal borders, outline frames, subtle dividers. |
| **Gunmetal** | `#383b3f` | Secondary input backgrounds, badge containers, secondary actions. |
| **Porcelain** | `#f7f8f8` | Primary text and icons (excellent readability against deep darks). |
| **Light Steel** | `#d0d6e0` | Secondary labels, disabled states, borders for tertiary elements. |
| **Storm Cloud** | `#8a8f98` | Tertiary text, metadata, low-priority descriptions. |
| **Fog Grey** | `#62666d` | Muted timestamps, deactivated links, structural annotations. |
| **Neon Lime** | `#e4f222` | **Primary Action / CTA Accent.** Used purely for buttons and active states. |
| **Aether Blue** | `#5e6ad2` | Decorative tech highlights, info highlights. |

### 📐 Spacing & Geometry
- **Base Unit:** `4px`
- **Spacing Scale:** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`
- **Border Radii:**
  - `default / cards / inputs / buttons`: **`6px`** (Signature precision rounded corners)
  - `badges`: `4px`
  - `tags`: `2px`
  - `pill / toggle`: `9999px`
- **Shadows:**
  - `sm`: `rgba(0, 0, 0, 0.4) 0px 2px 4px 0px`
  - `inset-card`: `rgb(35, 37, 42) 0px 0px 0px 1px inset` (creates high-end borders without visual weight)

### ✍️ Typography (Inter Variable & Berkeley Mono)
- **Primary Typeface:** `Inter Variable` (substitute `Inter` on Google Fonts)
- **Technical Monospace:** `Berkeley Mono` (substitute `JetBrains Mono` or `IBM Plex Mono`)
- **Key Display Style:** `font-weight: 590` (medium-bold) or `font-weight: 510` (medium) at negative letter-spacing:
  - Heading: `24px`, line-height `1.33`, letter-spacing `-0.22px`
  - Body: `14px`, line-height `1.4`, letter-spacing `-0.13px`

### 💡 Do's and Don'ts
* **DO** layer surfaces progressively (`Pitch Black` canvas ➡️ `Graphite` card ➡️ `Deep Slate` modal).
* **DO** use `Neon Lime` (`#e4f222`) **exclusively** for high-priority interactive components.
* **DON'T** use diffuse or large colorful drop shadows. Depth is achieved via color layering and crisp 1px borders.
* **DON'T** use generic Tailwind radii (like `rounded-lg` or `rounded-xl`). Stick strictly to `6px` (`rounded-[6px]`) for a unified premium look.

---

## 2. Supabase — Midnight Terminal Interface (Dark)

> **Vibe:** Technical, functional, deeply developer-centric. Absolute black surfaces are offset by a vibrant, confident "Supabase Green" highlight that gives a terminal-like aesthetic.

### 🎨 Color Palette (Tokens)
| Name | Hex Code | Semantic Role |
| :--- | :--- | :--- |
| **Midnight Abyss** | `#000000` | Deepest background elements, full-bleed graphic containers. |
| **Ebony Canvas** | `#121212` | Primary page canvas, base background. |
| **Steel Surface** | `#2e2e2e` | Card backgrounds, elevated modules, modals. |
| **Graphite Base** | `#242424` | Input fields, secondary button fills. |
| **Carbon Border** | `#393939` | Input borders, separators, structural lines. |
| **Whiteout** | `#fafafa` | Primary text and major headlines (extreme readability). |
| **Mid-Gray Text** | `#898989` | Muted descriptions, low-emphasis labels. |
| **Supabase Green** | `#3ecf8e` | **Active brand accents, success highlights, primary links.** |
| **Forest CTA** | `#006239` | Background for primary Call-to-Action button. |
| **Glow Green** | `#00c573` | Link hover states, active indicators. |

### 📐 Spacing & Geometry
- **Base Unit:** `8px` (more comfortable, breathing room)
- **Spacing Scale:** `8px`, `16px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`
- **Border Radii:**
  - `cards / modals`: **`16px`** (softer containment)
  - `inputs / buttons`: **`6px`** (sharp interactive points)
  - `pills / alerts`: `9999px`
- **Shadows:** None (Supabase completely avoids drop shadows. Layering is entirely established using background value shifts from `#121212` directly to `#2e2e2e`).

### ✍️ Typography (Circular & Source Code Pro)
- **Primary Typeface:** `Circular` (substitute `Inter` or `Outfit` from Google Fonts)
- **Code Monospace:** `Source Code Pro` (substitute `Fira Code`)
- **Key Hierarchy:**
  - Display: `72px`, line-height `1.11`, letter-spacing `-0.007em`
  - Subheading: `18px`, line-height `1.38`, letter-spacing `-0.007em`
  - Body Sm: `14px`, line-height `1.5`, letter-spacing `-0.007em`

### 💡 Do's and Don'ts
* **DO** use exact background color shifts (`#121212` ➡️ `#2e2e2e`) to denote elevation instead of shadows.
* **DO** keep the spacing scale strictly in increments of 8px to guarantee visual consistency.
* **DON'T** mix custom gradients or colorful backdrops. Let the dark theme remain clean, matte, and flat.

---

## 3. ElevenLabs — Architect's Warm Vellum (Light)

> **Vibe:** Like an architectural blueprint, a museum placard, or a premium editorial magazine. Almost completely monochrome with off-white, warm "papery" grounds, customized light-weight serifs, and pure black pill punctuations.

### 🎨 Color Palette (Tokens)
| Name | Hex Code | Semantic Role |
| :--- | :--- | :--- |
| **Eggshell** | `#fdfcfc` | Barely-off-white page canvas (warm, papery ground). |
| **Powder** | `#f5f3f1` | Hover backgrounds, active rows, highlighted blocks. |
| **Chalk** | `#e5e5e5` | universal thin borders, card borders, dividers. |
| **Obsidian** | `#000000` | Primary headings, main copy text, filled pill buttons. |
| **Gravel** | `#777169` | Secondary text, navigation labels, warm stone metadata. |
| **Slate** | `#a59f97` | Tertiary descriptors, icon strokes. |
| **Signal Blue** | `#0447ff` | AI Agent active states (restricted to tiny indicator dots). |
| **Ember** | `#ff4704` | Creative engine active states (restricted to tiny indicator dots). |

### 📐 Spacing & Geometry
- **Base Unit:** `4px`
- **Spacing Scale:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `80px`, `120px`
- **Border Radii:**
  - `buttons / tags`: **`9999px`** (Obsidian black rounded capsules)
  - `cards`: **`16px`**
  - `inputs`: **`0px`** (Editorial flat style with sharp inputs, no border-radius)
  - `modals`: `24px`
- **Shadows:** Hairline float.
  - `hairline-float`: `rgba(0, 0, 0, 0.4) 0px 0px 1px 0px` (minimal detach)
  - `card-inset`: `rgba(0, 0, 0, 0.075) 0px 0px 0px 0.5px inset` (thin borders without weight)

### ✍️ Typography (Waldenburg & Inter)
- **Headline Serif:** `Waldenburg` (substitute `Cormorant Garamond` or `Libre Baskerville` at weight 300)
- **Product Monogram:** `WaldenburgFH` (substitute `Inter` at weight 700 with letter-spacing `0.7px`)
- **Body & Controls:** `Inter`
- **Key Editorial Move:**
  - Headlines use **weight 300** with tight tracking (`-0.02em`) at larger sizes (`32px` to `48px`). Inverts standard bold tech headings.
  - Monospace (substitute `Geist Mono` or `JetBrains Mono`) is reserved for technical descriptors like `[whispers]`, `[ironic]`.

### 💡 Do's and Don'ts
* **DO** use absolute black (`#000000`) pill buttons as the single punctuation on the papery canvas.
* **DO** keep inputs strictly `0px` border-radius to preserve the editorial grid.
* **DON'T** introduce saturated color gradients. The signal colors (`Signal Blue` / `Ember`) must strictly occupy tiny `<span className="w-2 h-2 rounded-full" />` dots.

---

## 4. How to Apply These Styles in Tailwind CSS v4

To apply these beautifully designed themes directly into **Licenças360**, copy and paste these definitions inside your `@theme` directive in [globals.css](file:///c:/Users/Rubens/.gemini/antigravity/scratch/licencas360/src/app/globals.css):

```css
@theme {
  /* ----------------------------------------- */
  /* Linear Theme Custom Properties            */
  /* ----------------------------------------- */
  --color-linear-black: #08090a;
  --color-linear-graphite: #0f1011;
  --color-linear-slate: #161718;
  --color-linear-border: #23252a;
  --color-linear-gunmetal: #383b3f;
  --color-linear-text: #f7f8f8;
  --color-linear-muted: #8a8f98;
  --color-linear-lime: #e4f222;

  /* ----------------------------------------- */
  /* Supabase Theme Custom Properties          */
  /* ----------------------------------------- */
  --color-supabase-black: #000000;
  --color-supabase-canvas: #121212;
  --color-supabase-card: #2e2e2e;
  --color-supabase-input: #242424;
  --color-supabase-border: #393939;
  --color-supabase-text: #fafafa;
  --color-supabase-green: #3ecf8e;
  --color-supabase-forest: #006239;

  /* ----------------------------------------- */
  /* ElevenLabs Theme Custom Properties        */
  /* ----------------------------------------- */
  --color-eleven-eggshell: #fdfcfc;
  --color-eleven-powder: #f5f3f1;
  --color-eleven-chalk: #e5e5e5;
  --color-eleven-obsidian: #000000;
  --color-eleven-gravel: #777169;
  --color-eleven-slate: #a59f97;
  --color-eleven-blue: #0447ff;
  --color-eleven-ember: #ff4704;
}
```

### Quick Component Implementation Recipes

#### A. Linear-Style Premium Dark Card
```tsx
<div className="bg-linear-graphite border border-linear-border rounded-[6px] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]">
  <span className="text-xs text-linear-muted font-mono tracking-wider">LICENSE NO. 091</span>
  <h3 className="text-lg font-medium text-linear-text tracking-tight mt-1">Vigilância Sanitária</h3>
  <p className="text-sm text-linear-muted mt-2">Validade até 12 de Dezembro de 2026</p>
  <button className="mt-4 bg-linear-lime hover:bg-opacity-90 text-linear-black font-semibold text-xs py-2 px-4 rounded-[6px] transition-all">
    Renovar Licença
  </button>
</div>
```

#### B. ElevenLabs-Style Editorial Form Row
```tsx
<div className="bg-eleven-eggshell p-6 border-b border-eleven-chalk">
  <span className="text-xs font-mono uppercase tracking-widest text-eleven-gravel">Empresa Emitente</span>
  <h2 className="font-serif font-light text-3xl text-eleven-obsidian tracking-tight mt-2 mb-6">
    Configurações da Licença
  </h2>
  <div className="space-y-4">
    <label className="block text-xs font-medium text-eleven-gravel uppercase">Nome do Documento</label>
    <input 
      type="text" 
      placeholder="Alvará de Funcionamento..."
      className="w-full bg-white border border-eleven-chalk rounded-none py-3 px-4 text-sm text-eleven-obsidian placeholder-eleven-slate focus:outline-none focus:border-eleven-obsidian transition-colors"
    />
    <button className="bg-eleven-obsidian hover:bg-opacity-80 text-white font-medium text-xs py-2.5 px-6 rounded-full transition-all">
      Salvar Alterações
    </button>
  </div>
</div>
```
