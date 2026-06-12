'use client';

import { useState } from 'react';
import MobileView from './MobileView';
import DesktopView from './DesktopView';

export default function Home() {
  // MASTER MEMORY VAULTS (Shared across both view systems)
  const [quantity, setQuantity] = useState<number>(0);
  const [viewCart, setViewCart] = useState<boolean>(false);
  const [cartItemsCount, setCartItemsCount] = useState<number>(0);
  const [currentImgIndex, setCurrentImgIndex] = useState<number>(1);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  return (
    <main className="bg-white min-h-screen text-slate-800 font-sans">
      {/* 1. MOBILE ZONE: Visible only below the 'lg' media breakpoint */}
      <div className="lg:hidden">
        <MobileView 
          quantity={quantity} 
          setQuantity={setQuantity}
          viewCart={viewCart}
          setViewCart={setViewCart}
          cartItemsCount={cartItemsCount}
          setCartItemsCount={setCartItemsCount}
          currentImgIndex={currentImgIndex}
          setCurrentImgIndex={setCurrentImgIndex}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />
      </div>

      {/* 2. DESKTOP ZONE: Hidden by default, wakes up at 'lg' and above */}
      <div className="hidden lg:block">
        <DesktopView 
          quantity={quantity} 
          setQuantity={setQuantity}
          viewCart={viewCart}
          setViewCart={setViewCart}
          cartItemsCount={cartItemsCount}
          setCartItemsCount={setCartItemsCount}
          currentImgIndex={currentImgIndex}
          setCurrentImgIndex={setCurrentImgIndex}
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          isLightboxOpen={isLightboxOpen}
          setIsLightboxOpen={setIsLightboxOpen}
        />
      </div>
    </main>
  );
}
