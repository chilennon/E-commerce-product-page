"use client";

import Image from "next/image";

interface DesktopProps {
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  viewCart: boolean;
  setViewCart: React.Dispatch<React.SetStateAction<boolean>>;
  cartItemsCount: number;
  setCartItemsCount: React.Dispatch<React.SetStateAction<number>>;
  currentImgIndex: number;
  setCurrentImgIndex: React.Dispatch<React.SetStateAction<number>>;
  isMenuOpen: boolean;
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isLightboxOpen: boolean;
  setIsLightboxOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function DesktopView({
  quantity,
  setQuantity,
  viewCart,
  setViewCart,
  cartItemsCount,
  setCartItemsCount,
  currentImgIndex,
  setCurrentImgIndex,
  isLightboxOpen,
  setIsLightboxOpen,
}: DesktopProps) {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans relative max-w-6xl mx-auto px-6">
      {/* 1. DESKTOP NAVIGATION BAR (menuBar) */}
      <nav className="flex items-center justify-between border-b border-slate-200 h-28 relative">
        {/* Left Side Navigation (leftSideMenu) */}
        <div className="flex items-center gap-14 h-full">
          <div className="relative w-36 h-5 cursor-pointer">
            <Image
              src="/images/logo.svg"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>

          {/* Nav Links */}
          <div className="flex items-center gap-8 h-full text-slate-500 font-medium">
            <button
              type="button"
              className="hover:text-slate-900 border-b-4 border-transparent hover:border-orange-500 h-28 pt-1 transition-all"
            >
              Collections
            </button>
            <button
              type="button"
              className="hover:text-slate-900 border-b-4 border-transparent hover:border-orange-500 h-28 pt-1 transition-all"
            >
              Men
            </button>
            <button
              type="button"
              className="hover:text-slate-900 border-b-4 border-transparent hover:border-orange-500 h-28 pt-1 transition-all"
            >
              Women
            </button>
            <button
              type="button"
              className="hover:text-slate-900 border-b-4 border-transparent hover:border-orange-500 h-28 pt-1 transition-all"
            >
              About
            </button>
            <button
              type="button"
              className="hover:text-slate-900 border-b-4 border-transparent hover:border-orange-500 h-28 pt-1 transition-all"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Right Side Navigation (rightSideMenu) */}
        <div className="flex items-center gap-10">
          {/* Cart Icon Button (cartImageButton) */}
          <button
            type="button"
            className="relative w-6 h-6 hover:brightness-50 transition-all"
            onClick={() => setViewCart((prev) => !prev)} // Toggles the cart box
          >
            {/* Dynamic Cart Badge Indicator */}
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[9px] font-bold h-4 min-w-4 px-1 rounded-full flex items-center justify-center animate-pulse">
                {cartItemsCount}
              </span>
            )}
            <Image
              src="/images/icon-cart.svg"
              alt="Cart"
              fill
              className="object-contain cursor-pointer"
            />
          </button>

          {/* Profile Photo Button (profilePhotoButton) */}
          <button
            type="button"
            className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-transparent hover:border-orange-500 transition-all"
          >
            <Image
              src="/images/image-avatar.png"
              alt="Profile Avatar"
              fill
              className="object-cover"
            />
          </button>
        </div>

        {/* ========================================================
            2. ACTIVE SHOPPING CART POPUP PANEL (cartActive)
            ======================================================== */}
        {viewCart && (
          <div className="absolute top-24 right-0 z-50 bg-white rounded-xl shadow-2xl border border-slate-100 w-96 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="border-b border-slate-200 py-6 px-6">
              <h2 className="font-bold text-base text-slate-900">Cart</h2>
            </div>

            <div className="p-6">
              {cartItemsCount === 0 ? (
                // ROUTE A: Empty Cart (cartDescription)
                <div className="flex items-center justify-center py-14">
                  <p className="font-bold text-slate-400">
                    Your cart is empty.
                  </p>
                </div>
              ) : (
                // ROUTE B: Filled Cart (cartFilled)
                <>
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative w-12 h-12 rounded overflow-hidden shrink-0 bg-slate-50">
                      <Image
                        src="/images/image-product-1-thumbnail.jpg"
                        alt="Product Thumbnail"
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col gap-1 grow text-sm">
                      <p className="text-slate-500 truncate font-medium">
                        Fall Limited Edition Sneakers
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-slate-400">$125.00</p>
                        <p className="text-slate-400">x {cartItemsCount}</p>
                        <p className="font-bold text-slate-900">
                          ${(125 * cartItemsCount).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Trash Button - Empties state back to 0 */}
                    <button
                      type="button"
                      className="relative w-4 h-5 shrink-0 hover:brightness-50 transition-all"
                      onClick={() => setCartItemsCount(0)}
                    >
                      <Image
                        src="/images/icon-delete.svg"
                        alt="Delete Item"
                        fill
                        className="object-contain"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-14 w-full rounded-xl mt-6 transition-colors shadow-lg shadow-orange-500/20"
                  >
                    Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* 3. MAIN CONTENT ROW (The Grid Container for your image gallery and info cards) */}
      <div className="grid grid-cols-2 gap-24 pt-24 pb-16">
        {/* COLUMN 1: Image Gallery Blueprint (Left side) */}
        <div className="flex flex-col">
          {/* Main Large Product Display (mainImageContainer) */}
          <button
            type="button"
            className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-50 shadow-sm hover:opacity-90 transition-opacity cursor-zoom-in group"
            onClick={() => setIsLightboxOpen(true)} // Opens the showroom layer when clicked
          >
            <Image
              src={`/images/image-product-${currentImgIndex}.jpg`} // Reads the state index dynamically!
              alt="Main Sneaker Display"
              fill
              priority // Loads instantly to prevent layout shift
              className="object-cover"
            />
          </button>

          {/* Thumbnail Array Grid Row (imageRow) */}
          <div className="flex items-center justify-between gap-4 mt-8 w-full">
            {/* --- THUMBNAIL 1 --- */}
            <button
              type="button"
              className={`relative aspect-square w-24 rounded-xl overflow-hidden bg-white border-[3px] transition-all group ${
                currentImgIndex === 1
                  ? "border-orange-500" // Active styling state
                  : "border-transparent hover:opacity-70"
              }`}
              onClick={() => setCurrentImgIndex(1)} // Sets state gear to image 1
            >
              {/* Dimming layer overlay when active or hovered */}
              <div
                className={`absolute inset-0 z-10 transition-colors ${
                  currentImgIndex === 1
                    ? "bg-white/50"
                    : "bg-transparent group-hover:bg-white/20"
                }`}
              />
              <Image
                src="/images/image-product-1-thumbnail.jpg"
                alt="Product thumbnail 1"
                fill
                className="object-cover"
              />
            </button>

            {/* --- THUMBNAIL 2 --- */}
            <button
              type="button"
              className={`relative aspect-square w-24 rounded-xl overflow-hidden bg-white border-[3px] transition-all group ${
                currentImgIndex === 2
                  ? "border-orange-500"
                  : "border-transparent hover:opacity-70"
              }`}
              onClick={() => setCurrentImgIndex(2)}
            >
              <div
                className={`absolute inset-0 z-10 transition-colors ${
                  currentImgIndex === 2
                    ? "bg-white/50"
                    : "bg-transparent group-hover:bg-white/20"
                }`}
              />
              <Image
                src="/images/image-product-2-thumbnail.jpg"
                alt="Product thumbnail 2"
                fill
                className="object-cover"
              />
            </button>

            {/* --- THUMBNAIL 3 --- */}
            <button
              type="button"
              className={`relative aspect-square w-24 rounded-xl overflow-hidden bg-white border-[3px] transition-all group ${
                currentImgIndex === 3
                  ? "border-orange-500"
                  : "border-transparent hover:opacity-70"
              }`}
              onClick={() => setCurrentImgIndex(3)}
            >
              <div
                className={`absolute inset-0 z-10 transition-colors ${
                  currentImgIndex === 3
                    ? "bg-white/50"
                    : "bg-transparent group-hover:bg-white/20"
                }`}
              />
              <Image
                src="/images/image-product-3-thumbnail.jpg"
                alt="Product thumbnail 3"
                fill
                className="object-cover"
              />
            </button>

            {/* --- THUMBNAIL 4 --- */}
            <button
              type="button"
              className={`relative aspect-square w-24 rounded-xl overflow-hidden bg-white border-[3px] transition-all group ${
                currentImgIndex === 4
                  ? "border-orange-500"
                  : "border-transparent hover:opacity-70"
              }`}
              onClick={() => setCurrentImgIndex(4)}
            >
              <div
                className={`absolute inset-0 z-10 transition-colors ${
                  currentImgIndex === 4
                    ? "bg-white/50"
                    : "bg-transparent group-hover:bg-white/20"
                }`}
              />
              <Image
                src="/images/image-product-4-thumbnail.jpg"
                alt="Product thumbnail 4"
                fill
                className="object-cover"
              />
            </button>
          </div>
        </div>

        {/* COLUMN 2: Pricing & Product Details Blueprint (Right side) */}
        <div className="flex flex-col justify-center pt-4">
          {/* Company Tagline Heading (productHeader) */}
          <span className="text-orange-500 font-bold text-xs uppercase tracking-widest mb-4 block">
            Sneaker Company
          </span>

          {/* Product Title (productInfo) */}
          <h1 className="text-slate-900 font-extrabold text-5xl leading-tight mb-8">
            Fall Limited Edition
            <br />
            Sneakers
          </h1>

          {/* Description Explainer Text Block (productSpec) */}
          <div className="text-slate-500 text-base leading-relaxed mb-8 max-w-md">
            <p>
              These low-profile sneakers are your perfect casual wear companion.
              Featuring a durable rubber outer sole, they will withstand
              everything the weather can offer.
            </p>
          </div>

          {/* Pricing Stack Blocks (productPrice + productDiscount) */}
          <div className="flex flex-col gap-2 mb-10">
            <div className="flex items-center gap-4">
              <span className="text-slate-900 font-extrabold text-3xl tracking-tight">
                $125.00
              </span>
              <span className="bg-orange-100 text-orange-600 font-bold px-2 py-0.5 rounded text-base">
                50%
              </span>
            </div>
            <span className="line-through text-slate-400 font-bold text-base">
              $250.00
            </span>
          </div>

          {/* Interactive Operations Controls Wrapper (productCheckOut) */}
          <div className="flex items-center gap-4 w-full max-w-md">
            {/* Bounded Numerical Meter Counter (qualityChecker) */}
            <div className="grid grid-cols-3 items-center text-center bg-slate-100 h-14 w-36 rounded-xl overflow-hidden shrink-0">
              {/* Minus Step Button Indicator */}
              <button
                type="button"
                className="flex items-center justify-center h-full text-orange-500 font-extrabold text-2xl active:bg-slate-200 transition-colors select-none"
                onClick={() => setQuantity((prev) => (prev > 0 ? prev - 1 : 0))} // Floor block safeguard
              >
                -
              </button>

              {/* Dynamic Numerical Value Monitor Block (quantityCheck) */}
              <input
                type="text"
                value={quantity} // Read directly from your master state memory cell
                readOnly // Locks keyboard interaction pipelines to prevent layout bugs
                className="flex justify-center text-center font-bold bg-transparent border-none outline-none text-base text-slate-800 select-none"
              />

              {/* Plus Step Button Indicator */}
              <button
                type="button"
                className="flex items-center justify-center h-full text-orange-500 font-extrabold text-2xl active:bg-slate-200 transition-colors select-none"
                onClick={() =>
                  setQuantity((prev) => (prev < 99 ? prev + 1 : 99))
                } // Ceiling guard cap
              >
                +
              </button>
            </div>

            {/* Primary Purchase Commitment Trigger (addToCartContainer) */}
            <div className="grow">
              <button
                type="button"
                className="bg-orange-500 hover:bg-orange-600 active:scale-[0.98] transition-all text-white font-bold h-14 rounded-xl w-full flex items-center justify-center gap-4 shadow-lg shadow-orange-500/20"
                onClick={() => {
                  if (quantity > 0) {
                    setCartItemsCount(quantity); // Copy temporary clicks to persistent basket count
                    setViewCart(true); // Drop down shopping box tray frame visually
                  }
                }}
              >
                <Image
                  src="/images/icon-cart.svg"
                  alt="Cart Icon"
                  width={18}
                  height={18}
                  className="brightness-0 invert"
                />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
    4. DESKTOP SHOWROOM LIGHTBOX MODAL (productImagesLightbox)
    ======================================================== */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/75 animate-in fade-in duration-200">
          {/* 1. Backdrop Overlay Closer (lightboxOverlay) */}
          <div
            className="absolute inset-0 cursor-zoom-out"
            onClick={() => setIsLightboxOpen(false)}
          />

          {/* 2. Lightbox Interactive Stage Wrapper */}
          <div className="relative w-full max-w-lg z-10 flex flex-col items-center">
            {/* Absolute Close Window Trigger Cross (lightboxCloseBtn) */}
            <button
              type="button"
              className="absolute -top-10 right-0 p-2 text-white hover:text-orange-500 transition-colors group"
              onClick={() => setIsLightboxOpen(false)}
            >
              <Image
                src="/images/icon-close.svg"
                alt="Close Showroom"
                width={16}
                height={16}
                className="brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all"
              />
            </button>

            {/* 3. Main Large Lightbox Screen Canvas Container (Allows buttons to peak outside safely) */}
            <div className="relative w-full aspect-square bg-transparent">
              {/* INLINE IMAGE DECK FRAME: This wrapper traps the image cropping edges safely */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden bg-slate-100 shadow-2xl z-0">
                <Image
                  src={`/images/image-product-${currentImgIndex}.jpg`}
                  alt="Showroom Presentation Large"
                  fill
                  className="object-cover"
                />
              </div>

              {/* ========================================================
      NAVIGATION CONTROLS LAYER (Floating completely free of overflow limits)
      ======================================================== */}

              {/* Previous Navigation Blade Control (previousBtn) */}
              <button
                type="button"
                className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white h-12 w-12 rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform z-10 hover:brightness-95"
                onClick={() =>
                  setCurrentImgIndex((prev) => (prev === 1 ? 4 : prev - 1))
                }
              >
                <Image
                  src="/images/icon-previous.svg"
                  alt="Previous Frame"
                  width={12}
                  height={18}
                  className="pr-0.5"
                />
              </button>

              {/* Next Navigation Blade Control (nextBtn) */}
              <button
                type="button"
                className="absolute -right-6 top-1/2 -translate-y-1/2 bg-white h-12 w-12 rounded-full flex items-center justify-center shadow-2xl active:scale-90 transition-transform z-10 hover:brightness-95"
                onClick={() =>
                  setCurrentImgIndex((prev) => (prev === 4 ? 1 : prev + 1))
                }
              >
                <Image
                  src="/images/icon-next.svg"
                  alt="Next Frame"
                  width={12}
                  height={18}
                  className="pl-0.5"
                />
              </button>
            </div>

            {/* 4. Synced Lightbox Thumbnail Selection Strip (imageRowLightbox) */}
            <div className="flex items-center justify-center gap-6 mt-8 w-[85%]">
              {[1, 2, 3, 4].map((index) => (
                <button
                  key={index}
                  type="button"
                  className={`relative aspect-square w-20 rounded-xl overflow-hidden bg-white border-[3px] transition-all group ${
                    currentImgIndex === index
                      ? "border-orange-500"
                      : "border-transparent hover:opacity-80"
                  }`}
                  onClick={() => setCurrentImgIndex(index)}
                >
                  {/* White overlay highlight tint matching the original layout spec sheet */}
                  <div
                    className={`absolute inset-0 z-10 transition-colors ${
                      currentImgIndex === index
                        ? "bg-white/60"
                        : "bg-transparent group-hover:bg-white/10"
                    }`}
                  />
                  <Image
                    src={`/images/image-product-${index}-thumbnail.jpg`}
                    alt={`Product showroom thumbnail ${index}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
