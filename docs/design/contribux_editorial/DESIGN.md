# Design System Strategy: The Academic Atelier

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Academic Atelier."** 

Unlike standard peer-to-peer marketplaces that feel transactional and cold, this system is rooted in the warmth of a high-end editorial journal. It celebrates the "exchange of time" as a craft. We move away from the rigid, boxed-in layouts of traditional web apps, opting instead for **Organic Composition**. By leveraging intentional asymmetry, overlapping elements, and a sophisticated typographic scale, we create an environment that feels curated, human, and intellectually stimulating.

### The Editorial Shift
To break the "template" look:
- **Asymmetric Balance:** Hero sections should avoid center-alignment. Place typography on the left with imagery or "Time Credits" counters floating on the right, slightly breaking the container bounds.
- **Negative Space as Luxury:** We treat white space (or "cream space") not as empty, but as a structural element that gives the content room to breathe.
- **Micro-Texture:** A global, low-opacity grain (#1a1208 at 3% opacity) is overlaid on the entire background to provide a tactile, paper-like quality.

---

## 2. Colors & Surface Philosophy
The palette is a sophisticated blend of "Ink and Earth." It avoids the digital harshness of pure blacks and whites in favor of high-contrast, warm neutrals.

### Surface Hierarchy & The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections. 
Boundaries must be established through tonal transitions. Use the following hierarchy to nest elements:
- **Level 0 (Base):** `surface` (#fffcf7) – The foundational canvas.
- **Level 1 (Sections):** `surface-container-low` (#fcf9f3) – Large structural areas.
- **Level 2 (Interaction):** `surface-container` (#f6f4ec) – Inset areas or secondary modules.
- **Level 3 (Prominence):** `surface-container-highest` (#eae9dd) – Hover states or active selections.

### Glass & Soul
- **The Glassmorphism Rule:** Floating navigation bars or modal overlays must use a semi-transparent `surface` color with a `backdrop-blur: 12px`. This prevents the UI from feeling "pasted on" and allows the warm background to bleed through.
- **Signature Gradients:** For primary actions, use a subtle radial gradient transitioning from `primary` (#ac4218) to `primary-dim` (#9c370b) at a 45-degree angle. This adds a "visual soul" that flat colors lack.

---

## 3. Typography: The Editorial Voice
Our type system is designed to mimic the hierarchy of a premium printed broadsheet, blending the authority of a serif with the clarity of a modern grotesque.

| Level | Font Family | Character & Use |
| :--- | :--- | :--- |
| **Display** | *Playfair Display* | High-contrast, bold. Use *Italic* for keywords to add "The Human Touch." |
| **Headline** | *Playfair Display* | Bold, tight tracking (-2%). Used for page-level headers. |
| **Title** | *DM Sans* | Semi-bold. Used for card titles and section identifiers. |
| **Body** | *DM Sans* | Regular. Optimized for readability with a generous 1.6 line-height. |
| **Label** | **DM MONO** | **ALL CAPS.** Used for metadata, tags, and micro-copy to provide a "technical ledger" feel. |

---

## 4. Elevation & Depth
In "The Academic Atelier," depth is achieved through **Tonal Layering** rather than structural lines.

- **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. The subtle delta in hex value creates a natural, soft lift.
- **Ambient Shadows:** When a card requires a "floating" state (e.g., on hover), use a shadow: `0px 12px 32px rgba(26, 18, 8, 0.06)`. Note the use of the Dark Ink color in the shadow to mimic natural, ambient light.
- **The "Ghost Border" Fallback:** If a border is required for accessibility, use `outline-variant` (#babaaf) at **15% opacity**. Never use a 100% opaque border.
- **Interaction:** On hover, apply a `translateY(-2px)` transition (200ms ease-out). This provides a tactile "click-ready" feel.

---

## 5. Components

### Cards & Collections
- **Rule:** Forbid the use of divider lines. 
- **Execution:** Separate content using `Spacing-6` (2rem) or background shifts. A card title should sit on `surface-container-lowest`, while the footer of that card (e.g., "Hours Offered") sits on a `surface-container-high` strip at the bottom.
- **Radius:** All containers must use a fixed **16px** (`xl`) corner radius to maintain a friendly, approachable softness.

### Buttons (The "Seal")
- **Primary:** `primary` background with `on-primary` text. Use a slight shadow. No border.
- **Secondary:** Transparent background with a `Ghost Border` (15% opacity `outline-variant`).
- **Tertiary:** Text-only in `secondary` (#71624c) with an underline that appears only on hover.

### Time-Barter Chips
- Used for skill tags (e.g., "Python Tutoring," "Graphic Design").
- **Style:** Background `surface-container-highest`, Typography `label-md` (DM Mono, All Caps). 
- **Accent:** Use a 4px left-side decorative border in one of the accent colors (Coral, Sage, or Plum) to categorize the skill type.

### Input Fields
- Avoid the "box" look. Use a subtle `surface-container-low` background with a bottom-only `outline` (#818178) at 20% opacity. 
- On focus, the bottom border animates to `primary` (#ac4218) and the background shifts to `surface-container-lowest`.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use DM Mono for all numbers (Time Credits). It reinforces the "ledger/barter" concept.
- **Do** use Playfair Display Italics for emphasis in long-form text (e.g., "Exchange your *knowledge* for *time*").
- **Do** allow elements to overlap slightly (e.g., an avatar overlapping the edge of a card) to break the grid.

### Don't:
- **Don't** use pure #000000. It kills the "warm editorial" feel. Use `on-background` (#373831).
- **Don't** use 1px dividers between list items. Use vertical padding and tonal shifts instead.
- **Don't** use standard blue for links. Use `tertiary` (#4f6b50) or `primary` (#ac4218).
- **Don't** use sharp corners. The 16px radius is a mandatory brand signature.