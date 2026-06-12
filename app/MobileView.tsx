"use client";

import Image from "next/image";

// TypeScript Security Shield: Declares what types are being passed in as Props
interface MobileProps {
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
}

// Destructure the incoming variables directly inside the function signature
export default function MobileView({
  quantity,
  setQuantity,
  viewCart,
  setViewCart,
  cartItemsCount,
  setCartItemsCount,
  currentImgIndex,
  setCurrentImgIndex,
  isMenuOpen,
  setIsMenuOpen
}: MobileProps) {

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white h-14 flex items-center justify-between lg:hidden border-b border-gray-100 px-4">
        <div className="flex items-center py-4 gap-4">
          <button
            type="button"
            className="relative w-4 h-4 active:opacity-50 active:scale-90 transition-all"
            onClick={() => setIsMenuOpen(true)}
          >
            <Image
              src="/images/icon-menu.svg"
              alt="Menu"
              fill
              className="object-contain"
            />
          </button>
          <div className="relative w-36 h-5 ">
            <Image
              src="/images/logo.svg"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            className="relative w-6 h-6 active:opacity-50 active:scale-90 transition-all"
            onClick={() => setViewCart((prev) => !prev)}
          >
            {/* The Baseline Cart Icon */}
            <Image
              src="/images/icon-cart.svg"
              alt="Cart"
              fill
              className="object-contain"
            />

            {/* THE DYNAMIC ORANGE BADGE: Only renders if there are items in the basket */}
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold h-4 min-w-4 px-1 rounded-full flex items-center justify-center animate-fade-in select-none">
                {cartItemsCount}
              </span>
            )}
          </button>
          <div className="relative w-6 h-6 rounded-full overflow-hidden border border-orange-500 active:opacity-50 active:scale-90 transition-all">
            <Image
              src="/images/image-avatar.png"
              alt="Avatar"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </nav>

      <main className="pt-14">
        {/* Product Carousel Area */}
        <div className="relative w-full aspect-5/4 lg:hidden bg-gray-100">
          <Image
            src={`/images/image-product-${currentImgIndex}.jpg`}
            alt="Product"
            fill
            priority // Tells Next.js to load this instantly because it's at the top (LCP optimization)
            className="object-cover"
          />
          <button
            type="button"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white h-8 w-8 rounded-full flex items-center justify-center shadow active:opacity-50 active:scale-90 transition-all z-10"
            onClick={() =>
              setCurrentImgIndex((prev) => (prev === 1 ? 4 : prev - 1))
            }
          >
            <Image
              src="/images/icon-previous.svg"
              alt="Previous"
              width={12}
              height={18}
            />
          </button>

          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white h-8 w-8 rounded-full flex items-center justify-center shadow active:opacity-50 active:scale-90 transition-all z-10"
            onClick={() =>
              setCurrentImgIndex((prev) => (prev === 4 ? 1 : prev + 1))
            }
          >
            <Image
              src="/images/icon-next.svg"
              alt="Next"
              width={12}
              height={18}
            />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-6 lg:hidden">
          <h1 className="text-xs font-bold text-orange-500 mb-2 tracking-widest">
            SNEAKER COMPANY
          </h1>
          <h2 className="font-extrabold text-3xl leading-tight mb-4">
            Fall Limited Edition Sneakers
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            These low-profile sneakers are your perfect casual wear companion.
            Featuring a durable rubber outer sole, they will withstand
            everything the weather can offer.
          </p>
        </div>

        {/* Pricing */}
        <div className="px-6 pb-4 flex justify-between items-center lg:hidden">
          <div className="flex items-center gap-4">
            <p className="font-extrabold text-3xl">$125.00</p>
            <p className="font-bold text-base bg-black text-white px-2 py-0.5 rounded">
              50%
            </p>
          </div>
          <p className="line-through text-gray-400 font-bold">$250.00</p>
        </div>

        {/* Quantity Selector */}
        <div className="grid grid-cols-3 items-center text-center bg-gray-100 h-14 mx-6 rounded-xl lg:hidden">
          {/* Minus Button */}
          <button
            type="button"
            className="flex items-center justify-center h-full active:opacity-50 select-none"
            onClick={() => setQuantity((prev) => (prev > 0 ? prev - 1 : 0))} // Lower bound guard: stops at 0
          >
            <Image
              src="/images/icon-minus.svg"
              alt="Decrease"
              width={12}
              height={4}
            />
          </button>

          {/* Controlled Input Display */}
          <input
            type="text"
            value={quantity} // Controlled input tied to state memory
            readOnly // Keeps layout secure by blocking random keyboard typos
            className="flex justify-center text-center font-bold bg-transparent border-none outline-none text-lg select-none text-slate-800"
          />

          {/* Plus Button */}
          <button
            type="button"
            className="flex items-center justify-center h-full active:opacity-50 select-none"
            onClick={() => setQuantity((prev) => (prev < 99 ? prev + 1 : 99))} // Upper bound guard: stops at 99
          >
            <Image
              src="/images/icon-plus.svg"
              alt="Increase"
              width={12}
              height={12}
            />
          </button>
        </div>

        {/* Add to Cart Button */}
        <div className="mx-6 mt-4 mb-8 lg:hidden">
          <button
            type="button"
            className="bg-orange-500 hover:bg-orange-600 active:scale-98 transition-all h-14 rounded-xl w-full flex items-center justify-center font-bold text-white shadow-lg shadow-orange-500/30"
            onClick={() => {
              if (quantity > 0) {
                setCartItemsCount(quantity);
              }
            }}
          >
            <Image
              className="brightness-0 invert mr-4"
              src="/images/icon-cart.svg"
              alt="Cart Icon"
              width={18}
              height={18}
            />
            Add to cart
          </button>
        </div>

        {/* dim the background first*/}
        {isMenuOpen && (
          <div
            className={`fixed inset-0 z-50 bg-black/50 lg:hidden ${isMenuOpen ? "block" : "hidden"}`}
            onClick={() => setIsMenuOpen(false)} // Closes the menu when the backdrop is tapped
            role="button" // Tells accessibility screen-readers to treat this div like a button
            tabIndex={0} // Allows keyboard users to focus on it if needed
          >
            <div className="fixed inset-0 z-50 bg-black/50 lg:hidden">
              {/* Mobile view of when hamburger menu is clicked*/}
              <div
                className="w-[70%] h-full bg-white p-6 flex flex-col gap-8 shadow-2xl"
                onClick={(e) => e.stopPropagation()} // 👈 This blocks the bubble from traveling up!
              >
                <div>
                  <button onClick={() => setIsMenuOpen(false)}>
                    <Image
                      src="/images/icon-close.svg"
                      alt="Close Menu"
                      width={14}
                      height={14}
                      className="active:opacity-50 active:scale-90 transition-all"
                    />
                  </button>
                </div>

                <div className="flex flex-col items-start gap-4 font-bold">
                  <button className="active:opacity-50 active:scale-90 transition-all">
                    Collections
                  </button>
                  <button className="active:opacity-50 active:scale-90 transition-all">
                    Men
                  </button>
                  <button className="active:opacity-50 active:scale-90 transition-all">
                    Women
                  </button>
                  <button className="active:opacity-50 active:scale-90 transition-all">
                    About
                  </button>
                  <button className="active:opacity-50 active:scale-90 transition-all">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile view of cart filled popup */}
        {/* THE SINGLE UNIFIED CART CONTAINER */}
        {viewCart && (
          <div className="absolute top-16 left-2 right-2 z-40 bg-white rounded-xl shadow-2xl border border-gray-100 lg:hidden">
            <div className="border-b border-gray-200 py-4 px-6">
              <p className="font-bold text-base text-slate-900">Cart</p>
            </div>

            <div className="p-6">
              {/* THE CONDITIONAL SWITCH: Is the basket empty? */}
              {cartItemsCount === 0 ? (
                // --- ROUTE A: Empty Cart Sub-Layout ---
                <div className="flex items-center justify-center py-10">
                  <p className="font-bold text-gray-400">Your cart is empty.</p>
                </div>
              ) : (
                // --- ROUTE B: Filled Cart Sub-Layout ---
                <>
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative w-12 h-12 rounded overflow-hidden shrink-0">
                      <Image
                        src="/images/image-product-1-thumbnail.jpg"
                        alt="Thumbnail"
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col gap-0.5 grow">
                      <p className="text-sm text-gray-500 truncate">
                        Fall Limited Edition Sneakers
                      </p>
                      <div className="flex gap-2 text-sm">
                        <p className="text-gray-400">$125.00</p>
                        <p className="text-gray-400">x {cartItemsCount}</p>
                        <p className="font-bold text-gray-800">
                          ${(125 * cartItemsCount).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Trash button resets final purchase memory to 0 */}
                    <button
                      type="button"
                      className="relative w-4 h-5 shrink-0 active:opacity-50"
                      onClick={() => setCartItemsCount(0)}
                    >
                      <Image
                        src="/images/icon-delete.svg"
                        alt="Delete"
                        fill
                        className="object-contain"
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold h-12 w-full rounded-xl mt-6 transition-colors"
                  >
                    Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Desktop VIew */}

      </main>
    </div>
  );
}











  