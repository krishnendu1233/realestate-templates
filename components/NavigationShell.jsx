"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HamburgerMenu from "./HamburgerMenu";
import { DEMO_ITEMS } from "@/data/webinfo";

export default function NavigationShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navbar
        isMenuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
      />
      <HamburgerMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        demoItems={DEMO_ITEMS}
      />
      {children}
    </>
  );
}
