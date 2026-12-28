# Design System & Anti-AI-Slop Guardrails

This document defines the visual language of this Harlingen medspa website so every future page, promotion, or update feels calm, editorial, and bespoke rather than template-generated.

## Aesthetic Direction: Quiet Luxury Editorial
Informed by high-trust boutique medspas (Tribeca MedSpa, ZZ MedSpa, BeautyFix) adapted to a warm South Texas palette:

### Color Tokens (`src/styles/global.css`)
- **Canvas:** Warm Ivory (`#FAF8F5`) and Pale Sand (`#F2ECE4`) — never stark `#FFFFFF` everywhere or dark SaaS slate.
- **Ink:** Deep Espresso (`#1C1917`) and Warm Taupe (`#6E655E`) — warm, grounded contrast.
- **Accent:** Muted Champagne (`#B8935A` / `#9B7843`) used sparingly for italic emphasis, hairlines, and key price callouts.
- **Hairlines:** Soft Linen (`#E8DFD3`) 1px architectural rules instead of heavy box shadows.

### Typography
- **Display & Headings:** `Cormorant Garamond` (editorial serif, high contrast, tight tracking, italic emphasis on 1–2 key words).
- **Navigation & Labels:** `Plus Jakarta Sans` at small scale (`11px–12px`), uppercase, generous tracking (`0.16em–0.22em`).
- **Body:** `Plus Jakarta Sans` in calm, concise, natural-sounding sentences.

### Hard Rules (What We Explicitly Avoid)
1. **Zero Emojis in UI:** Never place emojis (`📞`, `💬`, `🌐`, `⏱`, `📍`, `🔒`, `✦`) in navigation, buttons, metadata, or cards. Use clean typography or ultra-thin 1.5px stroke SVGs when truly needed.
2. **Sharp Architectural Geometry (`0px–2px`):** Buttons, photo frames, and containers use crisp straight edges (not bubbly `rounded-2xl` SaaS boxes or stacked colored pills).
3. **Photography Leads the Hero:** Never replace hero photography with dark metric/stat dashboards or 4-column trust bars. Keep the hero serene: photography, clear headline, concise subtitle, and 1–2 rectangular CTAs.
4. **Menu-Style Pricing Over Card Walls:** Present services and transparent pricing as an editorial hairline menu (left: treatment + description + duration; right: price + subtle action) rather than repetitive identical boxes.
5. **No AI Copywriting Clichés:** Avoid stacked em-dashes, exaggerated promises, or generic buzzwords (*elevate*, *transformative*, *tailored to your unique journey*). Write how a warm Harlingen clinic owner actually speaks.
6. **Quiet Compliance:** Handle Texas Medical Board Medical Director disclosures and HIPAA privacy notices with quiet dignity in the Studio/About section and footer—never shouting from the hero.
