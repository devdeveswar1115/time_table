# NCSC502 Study Timetable Design Philosophy

## Design Approach: Academic Excellence with Modern Clarity

### Chosen Design Direction: **Structured Academic Dashboard**

**Design Movement:** Contemporary academic/professional dashboards with a focus on clarity, hierarchy, and purposeful information architecture. Inspired by modern learning management systems and research platforms, but elevated with refined typography and intentional spacing.

**Core Principles:**

1. **Information Hierarchy** - Content is organized by visual weight and temporal progression; the most critical study items are immediately visible
2. **Temporal Clarity** - Days, weeks, and progress are visually distinct; users always know where they are in the 20-day journey
3. **Modular Composition** - Each unit/day is a self-contained card that can be scanned quickly or expanded for detail
4. **Purposeful Minimalism** - Every visual element serves information delivery; decorative elements are minimal but intentional

**Color Philosophy:**

- **Primary Palette:** Deep navy-blue (#1e3a5f) as the anchor color representing academic rigor and focus
- **Unit Colors:** Each of the 10 units gets a distinct, muted accent color (derived from a cohesive palette) to enable quick visual scanning
- **Supporting Colors:** Soft grays for secondary information, warm accent (sage green) for progress/completion states, subtle red for priority/important items
- **Reasoning:** The palette conveys professionalism and clarity while the distinct unit colors make it easy to track which topics belong together across days

**Layout Paradigm:**

- **Primary View:** A vertical timeline/calendar grid showing all 20 days with unit assignments, progress indicators, and time allocations
- **Secondary View:** Expandable unit cards that show detailed topics, learning outcomes, and resources for deep-dive study
- **Navigation:** Sticky header with course info and progress overview; main content area with day-by-day breakdown; right sidebar (on desktop) with quick stats and unit legend

**Signature Elements:**

1. **Progress Ring** - A circular progress indicator at the top showing overall completion percentage (0-100% across 20 days)
2. **Unit Color Badges** - Small colored circles/badges next to each unit name that appear throughout the interface for visual consistency
3. **Study Block Cards** - Each day is a card showing: date, unit(s), topics, hours allocated, and completion checkbox

**Interaction Philosophy:**

- Clicking a day card expands to show full topic details and learning outcomes
- Hovering over unit names shows a tooltip with the unit's full description
- Clicking a unit badge filters the timeline to show only that unit's days
- Checkboxes for marking days as complete provide immediate visual feedback and motivation

**Animation:**

- Smooth expand/collapse animations (200-250ms) when opening day cards
- Subtle fade-in for progress ring updates as the user marks days complete
- Gentle scale-up on hover for interactive elements (buttons, cards)
- No excessive motion; animations support usability, not distract

**Typography System:**

- **Display Font:** "Playfair Display" (serif) for main headings - conveys academic tradition with modern elegance
- **Body Font:** "Inter" (sans-serif) for all body text and UI labels - clean, highly readable, professional
- **Font Hierarchy:**
  - H1: 2.5rem, 700 weight (course title)
  - H2: 1.875rem, 600 weight (unit titles)
  - H3: 1.25rem, 600 weight (day headers)
  - Body: 1rem, 400 weight (topic descriptions)
  - Small: 0.875rem, 400 weight (metadata, time allocations)

**Brand Essence:**

- **Positioning:** A comprehensive, visually intelligent study companion for rigorous academic coursework that transforms overwhelming syllabi into achievable daily goals.
- **Personality:** Authoritative, organized, encouraging, clear. The interface should feel like a trusted academic advisor—knowledgeable, structured, but approachable.

**Brand Voice:**

- Headlines are direct and purposeful: "Day 5: Linear Algebra Foundations" (not "Welcome to Your Study Plan")
- CTAs are action-oriented: "Start Unit 2", "Mark as Complete", "View Resources" (not "Click Here")
- Microcopy is supportive: "You're on track! 25% complete" (not generic "Good job!")
- Example lines:
  - "Master the mathematical foundations that power modern AI and data science."
  - "Each day builds your confidence and competence in computing techniques."

**Wordmark & Logo:**

- A minimalist geometric mark combining a stylized "N" (for NCSC502) with a subtle upward arrow (representing progress/learning)
- The mark is bold, modern, and works at any size
- Color: Deep navy-blue (#1e3a5f)
- Never use the course code as a logo; the mark is the visual identity

**Signature Brand Color:**

- **Deep Navy-Blue (#1e3a5f)** - Unmistakably academic, professional, and trustworthy. This color appears in the logo, primary buttons, headings, and the progress ring.

---

## Visual Style Details

### Unit Color Palette (for 10 units):

1. **Unit 1 (Sets/Fuzzy/Rough Sets):** Teal (#0d9488)
2. **Unit 2 (Linear Algebra):** Indigo (#4f46e5)
3. **Unit 3 (Optimization):** Amber (#d97706)
4. **Unit 4 (Number Theory):** Rose (#e11d48)
5. **Unit 5 (Probability):** Cyan (#06b6d4)
6. **Unit 7 (Signal/Image):** Violet (#7c3aed)
7. **Unit 8 (Special Functions):** Orange (#f97316)
8. **Unit 9 (Interpolation):** Emerald (#10b981)
9. **Unit 10 (Programming):** Sky (#0ea5e9)
10. **Review/Assessment:** Gray (#6b7280)

### Spacing & Layout:

- **Base spacing unit:** 8px (all margins/padding are multiples of 8)
- **Card padding:** 24px
- **Section gaps:** 32px
- **Sidebar width:** 280px (on desktop)

### Shadows & Depth:

- **Card shadow:** `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)` (subtle)
- **Hover shadow:** `0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)` (elevated)
- **Modal shadow:** `0 20px 25px rgba(0,0,0,0.15), 0 10px 10px rgba(0,0,0,0.05)` (prominent)

### Responsive Behavior:

- **Desktop (1024px+):** Three-column layout (sidebar + main timeline + right stats panel)
- **Tablet (768px-1023px):** Two-column layout (main timeline + collapsible sidebar)
- **Mobile (<768px):** Single-column layout (stacked cards, collapsible unit filters)
