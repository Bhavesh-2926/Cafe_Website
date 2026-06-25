# Hype Rooftop Cafe & Lounge Website

Welcome to the official repository for the **Hype Rooftop Cafe & Lounge** website—a premium, interactive, and responsive single-page web experience designed with cozy watercolor scrapbook aesthetics. Located in Gumanpura, Kota, the website reflects the warm, rustic, and starry-night dining vibe of the cafe.

---

## 🎨 Design Concept & Aesthetics

The website is crafted to feel like an interactive digital scrapbook. It avoids rigid, grid-like bootstrap layouts in favor of an organic, hand-drawn design:
* **Watercolor Scrapbook Layout**: Uses paper texture backgrounds, torn notebook binder ring edges, and delicate watercolor splashes.
* **Swinging Navigation Planks**: A custom header featuring wooden signs hanging from a parallel-rope line, which swing gently under mouse hover.
* **3D Polaroid Tilt Effect**: Polaroid-style photo frames featuring custom cafe food and rooftop vibe images that dynamically rotate and tilt in 3D perspective based on mouse coordinates.
* **Custom Doodle Cursor**: The default browser cursor is hidden globally, replaced by a custom-drawn star vector cursor that converts to a solid gold fill when hovering over interactive elements.
* **Floating Scrapbook Particles**: Tiny stars, hearts, flowers, and leaves float gently up the screen, creating a relaxing, breezy rooftop atmosphere.

---

## 🛠️ Tech Stack

### Languages & Core Web Technologies
* **HTML5**: Semantic markup structuring the cozy scrapbook page borders, responsive grid layout layers, and modal popups. Optimized for clean SEO indexing.
* **CSS3 (Vanilla CSS)**: Employs custom CSS variables, advanced HSL colors, hand-drawn borders using organic border-radius properties (`border-radius: 255px 15px 225px 15px/15px 225px 15px 255px`), and complex keyframe animations for swinging physics.
* **Vanilla JavaScript (ES6+)**: Powers custom coordinate tracking for 3D card tilt effects, controls custom star cursor rendering, coordinates smooth page scrolling, and manages modal open/close states.

### Animation & Icon Libraries
* **GSAP (GreenSock Animation Platform v3.12.2)**: Provides smooth, hardware-accelerated transitions:
  - **GSAP ScrollTrigger**: Triggers staggered, physics-based entrance reveals when sections scroll into the viewport.
  - **GSAP ScrollToPlugin**: Handles mathematically eased scrolls when clicking rope navigation planks.
* **FontAwesome Icons (v6.4.0)**: Integrates vector-based, crisp icons into navigation planks, modal triggers, and detail headers.

### Typography (Google Fonts)
* **Playpen Sans**: Stylized hand-drawn font used for casual UI elements and card headings.
* **Caveat**: Handwritten cursive typeface used for polaroid captions and call-to-action taglines.
* **Outfit**: Clean, geometric sans-serif typeface selected for section headers and menu titles.
* **Inter**: High-readability sans-serif typeface used for menu descriptions and general body copy.

---

## 🚀 Key Features

* **Single Screen Desktop Fold**: The Hero (Home) section is vertically optimized for desktop screens (Full HD and Laptop resolutions) so that the navbar, center cafe branding title, cozy cafe building illustration, side polaroids, and the 4 highlight cards fit completely inside a single viewport fold without requiring any scroll.
* **Interactive QR Code Menu**: A premium, glassmorphic modal overlay showcasing a digital menu QR code, accessible via "Scan QR Menu" buttons. The background scroll locks when open to prevent double scrollbars.
* **Booking Call-to-Action**: Clicking the "Book Table" button triggers a smooth scroll to the contact section and flashes a highlighted dashed border around the booking phone CTA for visual focus.
* **Responsive Layout**: Seamless transition from desktop columns to a single-column layout on mobile, automatically converting the planks into compact, icon-only navigation points.

---

## ⚡ Performance & Interaction Optimizations

* **GPU-Accelerated Custom Cursor**: Mouse tracking is throttled via `requestAnimationFrame` using translation offsets (`translate3d`) and an organic easing factor (`0.2` interpolation) to remove input lag.
* **Static Particle Pool**: Floating particles are recycled from a fixed DOM pool of 12 elements to eliminate garbage collection stutters and layout repaints.
* **Transition Conflict Resolvers**:
  - Dynamically injects `.tilting` and `.gsap-animating` classes during mouse movement and entrance animations. This temporarily disables CSS transitions on active elements so they do not fight GSAP or JavaScript coordinate updates.
  - Resolved scale glitches on the center illustration by upgrading from `gsap.from` to `gsap.fromTo` to prevent the CSS transition from capturing scale values incorrectly on page load.
* **Browser Shaking Prevention**: Wrapped nav links in static, non-moving hover wrapper parents to lock hover bounds and eliminate the wiggling shake loop when swings shift elements away from the cursor.
* **Zoom Locking**: Prevented layout distortions on desktop by blocking trackpad zoom gestures (`Ctrl + scrollwheel`) and keyboard zooming shortcuts (`Ctrl` + `+`/`-`/`0`).

---

## 💻 Local Setup & Running Instructions

Since the website uses SVG graphics, local assets, and modular scripts, we recommend running it via a local web server to avoid browser `CORS` blocks.

### Quick Start:
1. Clone or download this project folder.
2. Open terminal inside the workspace directory.
3. Run the development server (disabled caching header option recommended to prevent stale files):
   ```bash
   npx -y http-server -p 8000 -c-1
   ```
4. Open your browser and navigate to:
   ```http
   http://127.0.0.1:8000/index.html
   ```
