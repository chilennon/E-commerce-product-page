# Frontend Mentor - E-commerce Product Page (Next.js + TypeScript)

This is a production-grade, highly responsive solution to the [E-commerce product page challenge on Frontend Mentor](https://frontendmentor.io). This project focuses heavily on state synchronization across disparate layouts, custom accessible mechanics, and optimal layout performance using Next.js.

## 🚀 Key Architectural Focus: "Baptized in Fire" State Management

Instead of building this project as a simple static design page, I architected this application to function like a real, scalable Software-as-a-Service (SaaS) tool.

* **Single Source of Truth (State Lifting):** Master state parameters (quantities, image carousels, active baskets, overlay visibilities) were lifted entirely into the main parent engine (`app/page.tsx`). 
* **Layout Synchronicity:** Because the backend logic state is unified, any action taken by a user on the mobile view instantly syncs across the system when scaled to a desktop resolution without data loss or memory leaks.
* **Component Prop Injection:** Leveraging explicit TypeScript `Interfaces` to drill functional states (`React.Dispatch`) securely down into decoupled responsive view files.
* **UX Safety Guards:** Applied absolute upper (99 items) and lower (0 items) logical bounds to counter states to safeguard the application UI from input anomalies.

## 🛠️ Built With

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling Engine:** Tailwind CSS
* **Asset Optimization:** Next.js `<Image />` Component (WebP formatting, automatic layout shift prevention)

## ✨ Interactive Features Engineered

* **Dynamic Cart Management:** Conditionals render an empty basket vs. an active invoice panel calculating quantities and total multiplication prices dynamically (`.toFixed(2)`).
* **Desktop Showroom Lightbox Modal:** Full-screen asset modal overlays utilizing element portals and event propagation barriers (`e.stopPropagation()`) to block unexpected bubble dismissal glitches.
* **Responsive Mobile Drawer Navigation:** Smooth fading overlays using Tailwind transition properties combined with unclickable ghost pointers (`pointer-events-none`).
* **Synced Thumbnail Image Carousel Gallery:** Linked image indices driving source generation arrays across both standard grid elements and the standalone overlay showroom.

## ⚙️ How To Run Locally

1. Clone this repository to your machine.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) inside your web browser.
