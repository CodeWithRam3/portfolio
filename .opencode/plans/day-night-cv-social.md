## Step 2 - CV Viewer Feature

### 2a. Place CV file
Copy Ram_Babu_Yadav_CV_(2).pdf to public/Ram_Yadav_CV.pdf

### 2b. NEW: src/components/CVModal.tsx
Full-screen overlay modal with iframe PDF viewer.
Closes on Escape key or backdrop click. Animated with framer-motion.

### 2c. Modify: src/components/Hero.tsx
Add useState for cvOpen, import CVModal + FileText.
Insert View CV button between View Projects and Get in Touch.
Add <CVModal> at bottom of section.
## Step 3 - Day/Night Mode + Background Effects

### 3a. src/index.css - Full rewrite
- Remove @theme block, use :root CSS variables for all colors
- Add html.light overrides for every variable
- Add body transition on background-color, color, border-color
- Add .grid-bg class (dot pattern at 32px spacing)
- Add *:focus-visible styles
- Keep grain, card-hover, section-label, animations

### 3b. src/index.html
Add inline flash-prevention script before <div id="root">

### 3c. NEW: src/components/Background.tsx
Canvas component:
- 6 floating particles drifting upward
- Large radial gradient orb following mouse with smooth lerp
- Theme-adaptive opacity (dark=0.06, light=0.04)
- Proper resize + cleanup

### 3d. src/App.tsx
- Add theme state, init from localStorage / prefers-color-scheme
- useEffect to sync html.light class + persist
- Add <Background theme={theme} /> + grid overlay
- Pass theme + toggleTheme to Navbar
- Replace hex colors with inline var(--)

### 3e. src/components/Navbar.tsx
- Accept theme + toggleTheme props
- Add sun/moon SVG toggle button
- Add scroll progress bar (2px gradient at top)
- Replace hex colors with inline var(--) styles

### 3f-3k. Section components (6 files)
Replace hex colors with inline var(--) styles
Files: Hero.tsx, About.tsx, Skills.tsx, Projects.tsx, Contact.tsx, Footer.tsx

### 3f bonus: Hero enhanced orbs
Replace 2 orbs with 3 animated gradient orbs

## Build Verification
npm run build (expected 0 errors)
