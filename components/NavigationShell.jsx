"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import HamburgerMenu from "./HamburgerMenu";
import { DEMO_ITEMS } from "@/data/webinfo";

export default function NavigationShell({ children }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isR1Demo = pathname === "/r1" || pathname?.startsWith("/r1/");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (isR1Demo) {
    return <>{children}</>;
  }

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
