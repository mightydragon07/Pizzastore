"use client";

import { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./ThemeProvider";
import { CartProvider } from "./CartProvider";
import { PreloaderProvider } from "./Preloader";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CartProvider>
          <PreloaderProvider>{children}</PreloaderProvider>
        </CartProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
